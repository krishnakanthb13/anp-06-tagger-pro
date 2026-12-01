import { jest } from "@jest/globals";
import plugin from "../tagger-pro.js";

describe("tagger-pro.js Plugin Export", () => {
    describe("Export Structure — Happy Path", () => {
        it("exports insertText as a function", () => {
            expect(typeof plugin.insertText).toBe("function");
        });

        it("exports all expected appOption commands", () => {
            expect(plugin.appOption).toBeDefined();
            expect(typeof plugin.appOption["Correlation Count Matrix for Tags"]).toBe("function");
            expect(typeof plugin.appOption["Clickable Links for Groups"]).toBe("function");
            expect(typeof plugin.appOption["Clickable Links for Tags"]).toBe("function");
        });
    });

    describe("Export Structure — Edge Cases", () => {
        it("exposes exactly the expected appOption keys", () => {
            expect(Object.keys(plugin.appOption)).toEqual([
                "Correlation Count Matrix for Tags",
                "Clickable Links for Groups",
                "Clickable Links for Tags"
            ]);
        });
    });

    describe("Plugin Delegation — Error Handling", () => {
        it("handles cancelled prompt cleanly via insertText", async () => {
            const app = {
                context: { noteUUID: "note-1" },
                findNote: jest.fn().mockResolvedValue({ uuid: "note-1", name: "Sample" }),
                prompt: jest.fn().mockResolvedValue(null),
                alert: jest.fn().mockResolvedValue(undefined)
            };

            await expect(plugin.insertText(app, "note-1")).resolves.toBeUndefined();
            expect(app.alert).toHaveBeenCalledTimes(1);
        });
    });
});
