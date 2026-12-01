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
 * @param {Array<{ tags?: string[] }>} notes - Notes containing tags.
 * @param {string} [footerTemplate=""] - Caveat/details footer Markdown.
 * @returns {string} Complete Markdown document for the Tag Clickable Links note.
 */
export function buildTagLinksMarkdown(notes, footerTemplate = "") {
    const safeNotes = Array.isArray(notes) ? notes : [];
    const noteTags = Array.from(
        new Set(safeNotes.flatMap(note => (Array.isArray(note?.tags) ? note.tags : [])))
    ).sort();
    const existingTagSet = new Set(noteTags);
    const parentTags = new Set();
    const uniqueMarkdownLinks = new Set();

    for (const tag of noteTags) {
        const markdownLink = formatTagToMarkdownLink(tag);
        if (markdownLink) {
            uniqueMarkdownLinks.add(markdownLink);
        }

        const parts = tag.split("/");
        let parentPath = "";

        for (const part of parts) {
            parentPath += `${part}/`;
            const trimmedPath = parentPath.slice(0, -1);
            if (!existingTagSet.has(trimmedPath)) {
                parentTags.add(trimmedPath);
            }
        }
    }

    for (const parentTag of parentTags) {
        const parentLink = formatTagToMarkdownLink(parentTag);
        if (parentLink) {
            uniqueMarkdownLinks.add(parentLink);
        }
    }

    const finalMarkdownLinks = Array.from(uniqueMarkdownLinks).join("\n");

    return `
---
${finalMarkdownLinks}
${footerTemplate}`;
}
