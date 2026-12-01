import { jest } from "@jest/globals";
import {
    addTagsToCurrentNote,
    addTagToCurrentNote,
    alertUser,
    fetchAllNotes,
    fetchNotesByTagFilters,
    findCurrentNote,
    getOrCreateReportNote,
    promptUser,
    setNoteName,
    writeAndNavigateToNote
} from "../../../lib/api/amplenoteApi.js";

describe("amplenoteApi", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe("findCurrentNote — Happy Path, Edge Cases & Error Handling", () => {
        it("resolves note from explicit noteUUID or app.context.noteUUID", async () => {
            const note = { uuid: "u-1", name: "Title" };
            const app = {
                context: { noteUUID: "u-ctx" },
                findNote: jest.fn().mockResolvedValue(note)
            };

            await expect(findCurrentNote(app, "u-1")).resolves.toBe(note);
            expect(app.findNote).toHaveBeenCalledWith({ uuid: "u-1" });

            await expect(findCurrentNote(app)).resolves.toBe(note);
            expect(app.findNote).toHaveBeenCalledWith({ uuid: "u-ctx" });
        });

        it("throws and logs when noteUUID is missing everywhere", async () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
            const app = { context: {}, findNote: jest.fn() };

            await expect(findCurrentNote(app)).rejects.toThrow("Missing noteUUID");
            expect(errorSpy).toHaveBeenCalledTimes(1);
        });
    });

    describe("promptUser & alertUser — Happy Path & Error Handling", () => {
        it("forwards prompt and alert calls to app", async () => {
            const app = {
                prompt: jest.fn().mockResolvedValue(["a"]),
                alert: jest.fn().mockResolvedValue(undefined)
            };

            await expect(promptUser(app, "Title", [])).resolves.toEqual(["a"]);
            expect(app.prompt).toHaveBeenCalledWith("Title", { inputs: [] });

            await expect(alertUser(app, "Hello")).resolves.toBeUndefined();
            expect(app.alert).toHaveBeenCalledWith("Hello");
        });

        it("logs and rethrows prompt errors, and logs alert errors without throwing", async () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
            const app = {
                prompt: jest.fn().mockRejectedValue(new Error("prompt fail")),
                alert: jest.fn().mockRejectedValue(new Error("alert fail"))
            };

            await expect(promptUser(app, "T", [])).rejects.toThrow("prompt fail");
            await expect(alertUser(app, "Msg")).resolves.toBeUndefined();
            expect(errorSpy).toHaveBeenCalledTimes(2);
        });
    });

    describe("setNoteName, addTagToCurrentNote & addTagsToCurrentNote", () => {
        it("updates note name and adds non-empty tags", async () => {
            const app = {
                context: { noteUUID: "n-1" },
                setNoteName: jest.fn().mockResolvedValue(undefined),
                addNoteTag: jest.fn().mockResolvedValue(undefined)
            };
            const note = { uuid: "n-1", name: "Old" };

            await setNoteName(app, note, "New");
            expect(app.setNoteName).toHaveBeenCalledWith(note, "New");

            await addTagToCurrentNote(app, "");
            expect(app.addNoteTag).not.toHaveBeenCalled();

            await addTagsToCurrentNote(app, ["t1", "", "t2"]);
            expect(app.addNoteTag).toHaveBeenCalledTimes(2);
            expect(app.addNoteTag).toHaveBeenNthCalledWith(1, { uuid: "n-1" }, "t1");
            expect(app.addNoteTag).toHaveBeenNthCalledWith(2, { uuid: "n-1" }, "t2");
        });

        it("throws when setNoteName receives null note", async () => {
            const app = { setNoteName: jest.fn() };
            await expect(setNoteName(app, null, "New")).rejects.toThrow(
                "setNoteName requires a valid note handle."
            );
        });
    });

    describe("fetchNotesByTagFilters & fetchAllNotes", () => {
        it("queries all notes when tagFilters is empty, or queries each filter in parallel", async () => {
            const app = {
                filterNotes: jest
                    .fn()
                    .mockResolvedValueOnce([{ uuid: "all-1" }])
                    .mockResolvedValueOnce([{ uuid: "a-1" }])
                    .mockResolvedValueOnce([{ uuid: "b-1" }])
            };

            await expect(fetchNotesByTagFilters(app, [])).resolves.toEqual([{ uuid: "all-1" }]);
            await expect(fetchNotesByTagFilters(app, ["tagA", "tagB"])).resolves.toEqual([
                { uuid: "a-1" },
                { uuid: "b-1" }
            ]);
            expect(app.filterNotes).toHaveBeenNthCalledWith(2, { tag: "tagA" });
            expect(app.filterNotes).toHaveBeenNthCalledWith(3, { tag: "tagB" });
        });

        it("fetches all notes via fetchAllNotes and defaults nullish return to []", async () => {
            const app = { filterNotes: jest.fn().mockResolvedValue(null) };
            await expect(fetchAllNotes(app)).resolves.toEqual([]);
        });
    });

    describe("getOrCreateReportNote & writeAndNavigateToNote", () => {
        it("returns existing setting UUID without creating a new note", async () => {
            const app = {
                settings: { MY_KEY: "existing-uuid" },
                createNote: jest.fn(),
                setSetting: jest.fn()
            };

            const uuid = await getOrCreateReportNote(app, {
                name: "Report",
                tags: ["-reports"],
                settingKey: "MY_KEY"
            });

            expect(uuid).toBe("existing-uuid");
            expect(app.createNote).not.toHaveBeenCalled();
        });

        it("creates note and saves setting when UUID does not exist", async () => {
            const app = {
                settings: {},
                createNote: jest.fn().mockResolvedValue("new-uuid"),
                setSetting: jest.fn().mockResolvedValue(undefined)
            };

            const uuid = await getOrCreateReportNote(app, {
                name: "Report",
                tags: ["-reports"],
                settingKey: "MY_KEY"
            });

            expect(uuid).toBe("new-uuid");
            expect(app.createNote).toHaveBeenCalledWith("Report", ["-reports"]);
            expect(app.setSetting).toHaveBeenCalledWith("MY_KEY", "new-uuid");
        });

        it("throws when note creation returns null or writeAndNavigateToNote has empty UUID", async () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
            const app = {
                settings: {},
                createNote: jest.fn().mockResolvedValue(null),
                replaceNoteContent: jest.fn(),
                navigate: jest.fn()
            };

            await expect(
                getOrCreateReportNote(app, { name: "Report", tags: [], settingKey: "K" })
            ).rejects.toThrow('Failed to create report note "Report".');

            await expect(writeAndNavigateToNote(app, "", "# md")).rejects.toThrow(
                "writeAndNavigateToNote requires a valid noteUUID."
            );
            expect(errorSpy).toHaveBeenCalledTimes(1);
        });

        it("replaces note content and navigates to note URL", async () => {
            const app = {
                replaceNoteContent: jest.fn().mockResolvedValue(undefined),
                navigate: jest.fn().mockResolvedValue(undefined)
            };

            await writeAndNavigateToNote(app, "note-99", "# Content");
            expect(app.replaceNoteContent).toHaveBeenCalledWith({ uuid: "note-99" }, "# Content");
            expect(app.navigate).toHaveBeenCalledWith("https://www.amplenote.com/notes/note-99");
        });
    });
});
