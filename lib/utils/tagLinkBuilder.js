/**
 * Escapes backslashes and square brackets inside Markdown link labels.
 * @param {string} text - Raw link label text.
 * @returns {string} Escaped Markdown label text.
 */
const escapeMarkdownLabel = (text) =>
    text.replace(/\\/g, "\\\\").replace(/\[/g, "\\[").replace(/\]/g, "\\]");

/**
 * Formats a single tag into an indented Amplenote Markdown link.
 * @param {string} tag - Tag path (e.g., "work/projects").
 * @returns {string} Indented Markdown list item with clickable Amplenote tag URL.
 */
export function formatTagToMarkdownLink(tag) {
    if (typeof tag !== "string" || !tag.trim()) {
        return "";
    }
    const formattedUrl = `https://www.amplenote.com/notes?tag=${encodeURIComponent(tag.trim())}`;
    const indentLevel = tag.split("/").length - 1;
    const indent = "  ".repeat(indentLevel);
    return `${indent}- [${escapeMarkdownLabel(tag)}](${formattedUrl})`;
}

/**
 * Builds the full Markdown report of clickable tag links from a collection of notes.
 * Links are emitted depth-first in path order (a parent immediately followed by its
 * children) so the indented list renders hierarchically rather than grouping real tags
 * above their synthesized parent paths.
 * @param {Array<{ tags?: string[] }>} notes - Notes containing tags.
 * @param {string} [footerTemplate=""] - Caveat/details footer Markdown.
 * @returns {string} Complete Markdown document for the Tag Clickable Links note.
 */
export function buildTagLinksMarkdown(notes, footerTemplate = "") {
    const safeNotes = Array.isArray(notes) ? notes : [];
    const noteTags = Array.from(
        new Set(safeNotes.flatMap(note => (Array.isArray(note?.tags) ? note.tags : [])))
    );
    const existingTagSet = new Set(noteTags);
    const allTags = new Set(noteTags);

    for (const tag of noteTags) {
        const parts = tag.split("/");
        let parentPath = "";

        for (const part of parts) {
            parentPath += `${part}/`;
            const trimmedPath = parentPath.slice(0, -1);
            if (!existingTagSet.has(trimmedPath)) {
                allTags.add(trimmedPath);
            }
        }
    }

    const orderedTags = Array.from(allTags).sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    );

    const finalMarkdownLinks = orderedTags
        .map(tag => formatTagToMarkdownLink(tag))
        .filter(Boolean)
        .join("\n");

    return `
---
${finalMarkdownLinks}
${footerTemplate}`;
}
