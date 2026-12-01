/**
 * Formats a note name with an emoji placed as prefix or suffix.
 * @param {string} noteName - Original note name.
 * @param {string} emoji - Selected emoji.
 * @param {string} [position=""] - "suffix" or empty string for prefix.
 * @returns {string} Updated note name.
 */
export function formatNoteNameWithEmoji(noteName, emoji, position = "") {
    const safeName = noteName ?? "";
    if (!emoji) {
        return safeName;
    }
    return position === "suffix" ? `${safeName} ${emoji}` : `${emoji} ${safeName}`;
}

/**
 * Formats a note name using a predefined preset's prefix and suffix without inserting "undefined".
 * @param {string} noteName - Original note name.
 * @param {string} [prefix=""] - Prefix string or emoji.
 * @param {string} [suffix=""] - Suffix string or emoji.
 * @returns {string} Updated note name.
 */
export function formatPredefinedNoteName(noteName, prefix = "", suffix = "") {
    const safeName = noteName ?? "";
    const safePrefix = prefix ?? "";
    const safeSuffix = suffix ?? "";
    return `${safePrefix}${safeName}${safeSuffix}`;
}

/**
 * Splits a comma-separated tag string into non-empty, trimmed tag names.
 * @param {string} tagString - Comma-separated tag input.
 * @returns {string[]} Array of non-empty trimmed tags.
 */
export function parseTagsList(tagString) {
    if (typeof tagString !== "string" || !tagString.trim()) {
        return [];
    }
    return tagString
        .split(",")
        .map(tag => tag.trim())
        .filter(Boolean);
}

/**
 * Returns a date/time formatted deterministically as YYYYMMDD and HHMMSS.
 * @param {Date} [now=new Date()] - Date instance to format.
 * @returns {{ YYMMDD: string, HHMMSS: string }} Formatted date/time parts.
 */
export function getCurrentDateTime(now = new Date()) {
    const date = now instanceof Date && !Number.isNaN(now.getTime()) ? now : new Date();
    const pad = (value) => String(value).padStart(2, "0");

    const YYMMDD = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
    const HHMMSS = `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
    return { YYMMDD, HHMMSS };
}
