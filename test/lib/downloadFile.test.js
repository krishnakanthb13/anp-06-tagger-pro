import { jest } from "@jest/globals";
import { downloadFile } from "../../lib/downloadFile.js";

describe("downloadFile", () => {
    let originalDocument;
    let originalBlob;
    let originalCreateObjectURL;
    let originalRevokeObjectURL;

    beforeEach(() => {
        originalDocument = globalThis.document;
        originalBlob = globalThis.Blob;
        originalCreateObjectURL = globalThis.URL.createObjectURL;
        originalRevokeObjectURL = globalThis.URL.revokeObjectURL;
    });

    afterEach(() => {
        globalThis.document = originalDocument;
        globalThis.Blob = originalBlob;
        globalThis.URL.createObjectURL = originalCreateObjectURL;
        globalThis.URL.revokeObjectURL = originalRevokeObjectURL;
        jest.restoreAllMocks();
    });

    describe("Happy Path", () => {
        it("creates an anchor, clicks it, removes it, and revokes the object URL", () => {
            jest.useFakeTimers();
            const link = { href: "", download: "", parentNode: null, click: jest.fn() };
            const body = {
                appendChild: jest.fn(el => {
                    el.parentNode = body;
                }),
                removeChild: jest.fn(el => {
                    el.parentNode = null;
                })
            };

            globalThis.document = {
                createElement: jest.fn(() => link),
                body
            };
            globalThis.Blob = jest.fn((parts, opts) => ({ parts, opts }));
            globalThis.URL.createObjectURL = jest.fn(() => "blob:mock-url");
            globalThis.URL.revokeObjectURL = jest.fn();

            const result = downloadFile("hello", "report.txt", "text/plain");

            expect(result).toBe(true);
            expect(globalThis.Blob).toHaveBeenCalledWith(["hello"], { type: "text/plain" });
            expect(link.download).toBe("report.txt");
            expect(link.click).toHaveBeenCalledTimes(1);
            expect(body.removeChild).toHaveBeenCalledWith(link);
            expect(globalThis.URL.revokeObjectURL).not.toHaveBeenCalled();

            // Revocation is deferred to a subsequent tick so the browser can start the download.
            jest.runAllTimers();
            expect(globalThis.URL.revokeObjectURL).toHaveBeenCalledWith("blob:mock-url");
            jest.useRealTimers();
        });
    });

    describe("Edge Cases", () => {
        it("returns false and logs error when document is unavailable", () => {
            delete globalThis.document;
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

            expect(downloadFile("data", "a.txt", "text/plain")).toBe(false);
            expect(errorSpy).toHaveBeenCalledTimes(1);
        });
    });

    describe("Error Handling", () => {
        it("revokes object URL and removes anchor even when click throws", () => {
            jest.useFakeTimers();
            const link = {
                href: "",
                download: "",
                parentNode: null,
                click: jest.fn(() => {
                    throw new Error("Click blocked");
                })
            };
            const body = {
                appendChild: jest.fn(el => {
                    el.parentNode = body;
                }),
                removeChild: jest.fn()
            };

            globalThis.document = {
                createElement: jest.fn(() => link),
                body
            };
            globalThis.Blob = jest.fn();
            globalThis.URL.createObjectURL = jest.fn(() => "blob:err-url");
            globalThis.URL.revokeObjectURL = jest.fn();

            expect(() => downloadFile("data", "a.txt", "text/plain")).toThrow("Click blocked");
            expect(body.removeChild).toHaveBeenCalledWith(link);
            jest.runAllTimers();
            expect(globalThis.URL.revokeObjectURL).toHaveBeenCalledWith("blob:err-url");
            jest.useRealTimers();
        });
    });
});
