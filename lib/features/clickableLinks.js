import {
    GROUP_LINKS_MARKDOWN,
    GROUP_REPORT_NOTE,
    TAG_LINKS_FOOTER,
    TAG_REPORT_NOTE
} from "../constants/reportConfig.js";
import {
    alertUser,
    fetchAllNotes,
    getOrCreateReportNote,
    writeAndNavigateToNote
} from "../api/amplenoteApi.js";
import { buildTagLinksMarkdown } from "../utils/index.js";

/**
 * Updates and opens the persistent note containing clickable Amplenote group links.
 * @param {object} app - Amplenote app interface.
 * @returns {Promise<void>}
 */
export async function openGroupLinksReport(app) {
    try {
        const groupNoteUUID = await getOrCreateReportNote(app, GROUP_REPORT_NOTE);
        if (!groupNoteUUID) {
            await alertUser(app, "Unable to locate or create the Group Clickable Links note.");
            return;
        }
        await writeAndNavigateToNote(app, groupNoteUUID, GROUP_LINKS_MARKDOWN);
    } catch (error) {
        console.error("openGroupLinksReport failed:", error);
        await alertUser(app, `Failed to open Group Clickable Links: ${error.message}`);
    }
}

/**
 * Generates, updates, and opens the persistent note containing clickable tag links.
 * @param {object} app - Amplenote app interface.
 * @returns {Promise<void>}
 */
export async function openTagLinksReport(app) {
    try {
        const notes = await fetchAllNotes(app);
        const tagMarkdown = buildTagLinksMarkdown(notes, TAG_LINKS_FOOTER);
        const tagNoteUUID = await getOrCreateReportNote(app, TAG_REPORT_NOTE);
        if (!tagNoteUUID) {
            await alertUser(app, "Unable to locate or create the Tag Clickable Links note.");
            return;
        }
        await writeAndNavigateToNote(app, tagNoteUUID, tagMarkdown);
    } catch (error) {
        console.error("openTagLinksReport failed:", error);
        await alertUser(app, `Failed to open Tag Clickable Links: ${error.message}`);
    }
}
