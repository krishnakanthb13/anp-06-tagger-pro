import { jest } from "@jest/globals";
import { generateCorrelationReport } from "../../../lib/features/correlationReport.js";
import { CANCEL_MESSAGE } from "../../../lib/constants/taggerOptions.js";

describe("correlationReport feature", () => {
    let originalDocument;
    let originalBlob;
    let originalCreateObjectURL;
    let originalRevokeObjectURL;

    beforeEach(() => {
        originalDocument = globalThis.document;
        originalBlob = globalThis.Blob;
        originalCreateObjectURL = globalThis.URL.createObjectURL;
        originalRevokeObjectURL = globalThis.URL.revokeObjectURL;

        const link = { href: "", download: "", parentNode: null, click: jest.fn() };
        const body = {
            appendChild: jest.fn(el => {
                el.parentNode = body;
            }),
            removeChild: jest.fn()
        };
        globalThis.document = { createElement: jest.fn(() => link), body };
        globalThis.Blob = jest.fn((parts, opts) => ({ parts, opts }));
        globalThis.URL.createObjectURL = jest.fn(() => "blob:report");
        globalThis.URL.revokeObjectURL = jest.fn();
    });

    afterEach(() => {
        globalThis.document = originalDocument;
        globalThis.Blob = originalBlob;
        globalThis.URL.createObjectURL = originalCreateObjectURL;
        globalThis.URL.revokeObjectURL = originalRevokeObjectURL;
        jest.restoreAllMocks();
    });

    describe("Happy Path", () => {
        it("fetches notes with include tags and triggers JSON download", async () => {
            jest.useFakeTimers();
            const app = {
                prompt: jest.fn().mockResolvedValue(["work, ideas", "", "json"]),
                alert: jest.fn().mockResolvedValue(undefined),
                filterNotes: jest.fn().mockResolvedValue([{ tags: ["work", "ideas"] }])
            };

            await generateCorrelationReport(app);

            expect(app.filterNotes).toHaveBeenNthCalledWith(1, { tag: "work" });
            expect(app.filterNotes).toHaveBeenNthCalledWith(2, { tag: "ideas" });
            expect(globalThis.Blob).toHaveBeenCalledTimes(1);
            jest.runAllTimers();
            expect(globalThis.URL.revokeObjectURL).toHaveBeenCalledWith("blob:report");
            jest.useRealTimers();
        });

        it("excludes tags by filtering fetched notes client-side", async () => {
            const app = {
                prompt: jest.fn().mockResolvedValue(["", "archived", "report"]),
                alert: jest.fn().mockResolvedValue(undefined),
                filterNotes: jest.fn().mockResolvedValue([
                    { tags: ["work"] },
                    { tags: ["archived"] }
                ])
            };

            await generateCorrelationReport(app);
            // Excludes fetch all notes once, then filter in memory (no `^` query sent).
            expect(app.filterNotes).toHaveBeenCalledWith({});
            expect(app.alert).not.toHaveBeenCalledWith("Choose either Include or Exclude.");
        });

        it("warns when the tag count exceeds the matrix cap", async () => {
            const manyTags = Array.from({ length: 250 }, (_, i) => `tag-${i}`);
            const app = {
                prompt: jest.fn().mockResolvedValue(["", "", "json"]),
                alert: jest.fn().mockResolvedValue(undefined),
                filterNotes: jest.fn().mockResolvedValue([{ tags: manyTags }])
            };

            await generateCorrelationReport(app);
            expect(app.alert).toHaveBeenCalledWith(
                expect.stringContaining("Too many unique tags")
            );
        });
    });

    describe("Edge Cases", () => {
        it("alerts when user cancels prompt", async () => {
            const app = {
                prompt: jest.fn().mockResolvedValue(null),
                alert: jest.fn().mockResolvedValue(undefined)
            };

            await generateCorrelationReport(app);
            expect(app.alert).toHaveBeenCalledWith(CANCEL_MESSAGE);
        });

        it("alerts when both include and exclude tags are selected", async () => {
            const app = {
                prompt: jest.fn().mockResolvedValue(["work", "archived", "report"]),
                alert: jest.fn().mockResolvedValue(undefined),
                filterNotes: jest.fn()
            };

            await generateCorrelationReport(app);
            expect(app.alert).toHaveBeenCalledWith("Choose either Include or Exclude.");
            expect(app.filterNotes).not.toHaveBeenCalled();
        });

        it("alerts when download format is invalid", async () => {
            const app = {
                prompt: jest.fn().mockResolvedValue(["", "", ""]),
                alert: jest.fn().mockResolvedValue(undefined),
                filterNotes: jest.fn().mockResolvedValue([])
            };

            await generateCorrelationReport(app);
            expect(app.alert).toHaveBeenCalledWith("Please select a valid format to download.");
        });
    });

    describe("Error Handling", () => {
        it("catches filterNotes errors and alerts user", async () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
            const app = {
                prompt: jest.fn().mockResolvedValue(["", "", "csv"]),
                alert: jest.fn().mockResolvedValue(undefined),
                filterNotes: jest.fn().mockRejectedValue(new Error("Query timeout"))
            };

            await generateCorrelationReport(app);
            expect(errorSpy).toHaveBeenCalled();
            expect(app.alert).toHaveBeenCalledWith(
                "Failed to generate correlation report: Query timeout"
            );
        });
    });
});
