import {
    buildTagLinksMarkdown,
    formatTagToMarkdownLink
} from "../../../lib/utils/tagLinkBuilder.js";

describe("tagLinkBuilder", () => {
    describe("formatTagToMarkdownLink — Happy Path, Edge Cases & Regression", () => {
        it("formats root and nested tags with proper indentation and URL encoding", () => {
            expect(formatTagToMarkdownLink("work")).toBe(
                "- [work](https://www.amplenote.com/notes?tag=work)"
            );
            expect(formatTagToMarkdownLink("work/project a")).toBe(
                "  - [work/project a](https://www.amplenote.com/notes?tag=work%2Fproject%20a)"
            );
        });

        it("escapes brackets and backslashes in Markdown link labels (Security Regression)", () => {
            expect(formatTagToMarkdownLink("tag[1]\\test")).toBe(
                "- [tag\\[1\\]\\\\test](https://www.amplenote.com/notes?tag=tag%5B1%5D%5Ctest)"
            );
        });

        it("returns empty string for invalid or blank tags", () => {
            expect(formatTagToMarkdownLink("")).toBe("");
            expect(formatTagToMarkdownLink("   ")).toBe("");
            expect(formatTagToMarkdownLink(null)).toBe("");
        });
    });

    describe("buildTagLinksMarkdown — Happy Path & Edge Cases", () => {
        it("deduplicates tags, synthesizes missing parent tags, and appends footer", () => {
            const notes = [
                { tags: ["work/alpha", "personal"] },
                { tags: ["work/alpha"] }
            ];
            const md = buildTagLinksMarkdown(notes, "---\nFooter");

            expect(md).toContain("- [personal](https://www.amplenote.com/notes?tag=personal)");
            expect(md).toContain("  - [work/alpha](https://www.amplenote.com/notes?tag=work%2Falpha)");
            expect(md).toContain("- [work](https://www.amplenote.com/notes?tag=work)");
            expect(md).toContain("---\nFooter");
        });

        it("orders parents immediately before their children (hierarchical rendering)", () => {
            const notes = [{ tags: ["work/alpha", "work/beta", "aaa-root"] }];
            const md = buildTagLinksMarkdown(notes, "");
            const lines = md.split("\n").filter(line => line.trim().startsWith("- ["));

            expect(lines).toEqual([
                "- [aaa-root](https://www.amplenote.com/notes?tag=aaa-root)",
                "- [work](https://www.amplenote.com/notes?tag=work)",
                "  - [work/alpha](https://www.amplenote.com/notes?tag=work%2Falpha)",
                "  - [work/beta](https://www.amplenote.com/notes?tag=work%2Fbeta)"
            ]);
        });

        it("handles null or empty notes gracefully", () => {
            const md = buildTagLinksMarkdown(null, "END");
            expect(md).toContain("---\n\nEND");
        });
    });
});
