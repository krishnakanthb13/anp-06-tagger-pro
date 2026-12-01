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
        it("queries all notes when tagFilters is empty, or queries each include filter in parallel", async () => {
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

        it("applies excludes as an AND intersection over all notes (not a union)", async () => {
            const app = {
                filterNotes: jest.fn().mockResolvedValue([
                    { uuid: "keep", tags: ["work"] },
                    { uuid: "has-a", tags: ["archived"] },
                    { uuid: "has-b", tags: ["done"] },
                    { uuid: "has-sub", tags: ["archived/old"] }
                ])
            };

            const notes = await fetchNotesByTagFilters(app, ["^archived", "^done"]);
            expect(app.filterNotes).toHaveBeenCalledTimes(1);
            expect(app.filterNotes).toHaveBeenCalledWith({});
            expect(notes).toEqual([{ uuid: "keep", tags: ["work"] }]);
        });

        it("intersects excludes with include matches", async () => {
            const app = {
                filterNotes: jest.fn().mockImplementation(({ tag }) => {
                    if (tag === "work") {
                        return Promise.resolve([
                            { uuid: "work-keep", tags: ["work"] },
                            { uuid: "work-archived", tags: ["work", "archived"] }
                        ]);
                    }
                    return Promise.resolve([]);
                })
            };

            const notes = await fetchNotesByTagFilters(app, ["work", "^archived"]);
            expect(notes).toEqual([{ uuid: "work-keep", tags: ["work"] }]);
        });

        it("fetches all notes via fetchAllNotes and defaults nullish return to []", async () => {
            const app = { filterNotes: jest.fn().mockResolvedValue(null) };
            await expect(fetchAllNotes(app)).resolves.toEqual([]);
        });
    });

    describe("getOrCreateReportNote & writeAndNavigateToNote", () => {
        it("returns existing setting UUID without creating a new note when the note still exists", async () => {
            const app = {
                settings: { MY_KEY: "existing-uuid" },
                findNote: jest.fn().mockResolvedValue({ uuid: "existing-uuid" }),
                createNote: jest.fn(),
                setSetting: jest.fn()
            };

            const uuid = await getOrCreateReportNote(app, {
                name: "Report",
                tags: ["-reports"],
                settingKey: "MY_KEY"
            });

            expect(uuid).toBe("existing-uuid");
            expect(app.findNote).toHaveBeenCalledWith({ uuid: "existing-uuid" });
            expect(app.createNote).not.toHaveBeenCalled();
        });

        it("recreates the note and refreshes the setting when the stored UUID is stale (deleted)", async () => {
            const app = {
                settings: { MY_KEY: "dead-uuid" },
                findNote: jest.fn().mockResolvedValue(null),
                createNote: jest.fn().mockResolvedValue("fresh-uuid"),
                setSetting: jest.fn().mockResolvedValue(undefined)
            };

            const uuid = await getOrCreateReportNote(app, {
                name: "Report",
                tags: ["-reports"],
                settingKey: "MY_KEY"
            });

            expect(uuid).toBe("fresh-uuid");
            expect(app.createNote).toHaveBeenCalledWith("Report", ["-reports"]);
            expect(app.setSetting).toHaveBeenCalledWith("MY_KEY", "fresh-uuid");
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

        it("uses app.getNoteURL when available, falling back to the default notes URL", async () => {
            const withGetNoteURL = {
                replaceNoteContent: jest.fn().mockResolvedValue(undefined),
                getNoteURL: jest.fn().mockResolvedValue("https://www.amplenote.com/notes/canonical-1"),
                navigate: jest.fn().mockResolvedValue(undefined)
            };
            await writeAndNavigateToNote(withGetNoteURL, "note-1", "# Content");
            expect(withGetNoteURL.navigate).toHaveBeenCalledWith(
                "https://www.amplenote.com/notes/canonical-1"
            );

            const withoutGetNoteURL = {
                replaceNoteContent: jest.fn().mockResolvedValue(undefined),
                navigate: jest.fn().mockResolvedValue(undefined)
            };
            await writeAndNavigateToNote(withoutGetNoteURL, "note-99", "# Content");
            expect(withoutGetNoteURL.navigate).toHaveBeenCalledWith(
                "https://www.amplenote.com/notes/note-99"
            );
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
