import {
    formatNoteNameWithEmoji,
    formatPredefinedNoteName,
    getCurrentDateTime,
    parseTagsList
} from "../../../lib/utils/noteFormatters.js";

describe("noteFormatters", () => {
    describe("formatNoteNameWithEmoji — Happy Path & Edge Cases", () => {
        it("prepends emoji when position is empty", () => {
            expect(formatNoteNameWithEmoji("My Note", "✅", "")).toBe("✅ My Note");
        });

        it("appends emoji when position is suffix", () => {
            expect(formatNoteNameWithEmoji("My Note", "📝", "suffix")).toBe("My Note 📝");
        });

        it("returns original name when emoji is empty or null", () => {
            expect(formatNoteNameWithEmoji("My Note", "", "suffix")).toBe("My Note");
            expect(formatNoteNameWithEmoji(null, "", "")).toBe("");
        });
    });

    describe("formatPredefinedNoteName — Happy Path & Regression", () => {
        it("applies both prefix and suffix", () => {
            expect(formatPredefinedNoteName("Tasks", "✅", "📝")).toBe("✅Tasks📝");
        });

        it("does not append 'undefined' when suffix or prefix is omitted (Preset 2 regression)", () => {
            expect(formatPredefinedNoteName("Ideas", "💡", undefined)).toBe("💡Ideas");
            expect(formatPredefinedNoteName("Note", undefined, undefined)).toBe("Note");
        });
    });

    describe("parseTagsList — Happy Path & Edge Cases", () => {
        it("splits and trims comma-separated tags", () => {
            expect(parseTagsList(" work, personal , ideas ")).toEqual([
                "work",
                "personal",
                "ideas"
            ]);
        });

        it("normalizes an array of tags (tags prompt may resolve to an array)", () => {
            expect(parseTagsList(["work", " personal ", "", null, undefined, "ideas"])).toEqual(
                ["work", "personal", "ideas"]
            );
            expect(parseTagsList([])).toEqual([]);
        });

        it("filters empty segments and handles non-string inputs", () => {
            expect(parseTagsList("work, , ,personal,")).toEqual(["work", "personal"]);
            expect(parseTagsList("")).toEqual([]);
            expect(parseTagsList(null)).toEqual([]);
            expect(parseTagsList(undefined)).toEqual([]);
            expect(parseTagsList(42)).toEqual([]);
        });
    });

    describe("getCurrentDateTime — Happy Path & Edge Cases", () => {
        it("formats a given Date deterministically as YYYYMMDD and HHMMSS", () => {
            const fixedDate = new Date(2026, 0, 5, 9, 4, 7);
            expect(getCurrentDateTime(fixedDate)).toEqual({
                YYYYMMDD: "20260105",
                HHMMSS: "090407"
            });
        });

        it("falls back to current date if invalid date is passed", () => {
            const result = getCurrentDateTime(new Date("invalid"));
            expect(result.YYYYMMDD).toMatch(/^\d{8}$/);
            expect(result.HHMMSS).toMatch(/^\d{6}$/);
        });
    });
});
