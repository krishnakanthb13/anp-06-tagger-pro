import { jest } from "@jest/globals";
import { customizeNote } from "../../../lib/features/customizeNote.js";
import { CANCEL_MESSAGE } from "../../../lib/constants/taggerOptions.js";

describe("customizeNote feature", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    const createAppMock = (overrides = {}) => ({
        context: { noteUUID: "note-1" },
        findNote: jest.fn().mockResolvedValue({ uuid: "note-1", name: "My Note" }),
        prompt: jest.fn(),
        alert: jest.fn().mockResolvedValue(undefined),
        setNoteName: jest.fn().mockResolvedValue(undefined),
        addNoteTag: jest.fn().mockResolvedValue(undefined),
        ...overrides
    });

    describe("Happy Path", () => {
        it("updates note name with emoji and adds multiTag and singleTag", async () => {
            const app = createAppMock({
                prompt: jest.fn().mockResolvedValue(["alpha, beta", "gamma", "✅", "suffix", ""])
            });

            const res = await customizeNote(app, "note-1");

            expect(res).toBeNull();
            expect(app.setNoteName).toHaveBeenCalledWith(
                { uuid: "note-1", name: "My Note" },
                "My Note ✅"
            );
            expect(app.addNoteTag).toHaveBeenNthCalledWith(1, { uuid: "note-1" }, "alpha");
            expect(app.addNoteTag).toHaveBeenNthCalledWith(2, { uuid: "note-1" }, "beta");
            expect(app.addNoteTag).toHaveBeenNthCalledWith(3, { uuid: "note-1" }, "gamma");
        });

        it("applies tags when the multi-tag prompt resolves to an array", async () => {
            const app = createAppMock({
                prompt: jest.fn().mockResolvedValue([["alpha", "beta"], "", "", "", ""])
            });

            await customizeNote(app, "note-1");

            expect(app.addNoteTag).toHaveBeenCalledTimes(2);
            expect(app.addNoteTag).toHaveBeenNthCalledWith(1, { uuid: "note-1" }, "alpha");
            expect(app.addNoteTag).toHaveBeenNthCalledWith(2, { uuid: "note-1" }, "beta");
        });

        it("applies predefined preset when custom inputs are omitted", async () => {
            const app = createAppMock({
                prompt: jest.fn().mockResolvedValue(["", "", "", "", "2"])
            });

            await customizeNote(app, "note-1");

            expect(app.setNoteName).toHaveBeenCalledWith(
                { uuid: "note-1", name: "My Note" },
                "💡My Note"
            );
            expect(app.addNoteTag).toHaveBeenCalledTimes(3);
            expect(app.addNoteTag).toHaveBeenNthCalledWith(
                1,
                { uuid: "note-1" },
                "-reports/-tagger-pro/ideabox"
            );
            expect(app.addNoteTag).toHaveBeenNthCalledWith(
                2,
                { uuid: "note-1" },
                "-reports/-tagger-pro/ideas"
            );
            expect(app.addNoteTag).toHaveBeenNthCalledWith(
                3,
                { uuid: "note-1" },
                "-reports/-tagger-pro/thinking"
            );
        });
    });

    describe("Edge Cases & Regression", () => {
        it("alerts and exits when user cancels prompt", async () => {
            const app = createAppMock({ prompt: jest.fn().mockResolvedValue(null) });

            const res = await customizeNote(app, "note-1");
            expect(res).toBeNull();
            expect(app.alert).toHaveBeenCalledWith(CANCEL_MESSAGE);
            expect(app.setNoteName).not.toHaveBeenCalled();
        });

        it("does not overwrite note title when all fields including predefined are empty (Regression)", async () => {
            const app = createAppMock({
                prompt: jest.fn().mockResolvedValue(["", "", "", "", ""])
            });

            await customizeNote(app, "note-1");
            expect(app.setNoteName).not.toHaveBeenCalled();
            expect(app.addNoteTag).not.toHaveBeenCalled();
        });

        it("treats position-only input as no custom change so a preset still applies", async () => {
            const app = createAppMock({
                prompt: jest.fn().mockResolvedValue(["", "", "", "suffix", "2"])
            });

            await customizeNote(app, "note-1");
            expect(app.setNoteName).toHaveBeenCalledWith(
                { uuid: "note-1", name: "My Note" },
                "💡My Note"
            );
        });

        it("alerts cleanly when active note is not found", async () => {
            const app = createAppMock({ findNote: jest.fn().mockResolvedValue(null) });

            const res = await customizeNote(app, "note-1");
            expect(res).toBeNull();
            expect(app.alert).toHaveBeenCalledWith("Could not find the active note.");
        });
    });

    describe("Error Handling", () => {
        it("catches API errors, logs them, and alerts the user", async () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
            const app = createAppMock({
                findNote: jest.fn().mockRejectedValue(new Error("DB offline"))
            });

            const res = await customizeNote(app, "note-1");
            expect(res).toBeNull();
            expect(errorSpy).toHaveBeenCalled();
            expect(app.alert).toHaveBeenCalledWith("Failed to customize note: DB offline");
        });
    });
});
