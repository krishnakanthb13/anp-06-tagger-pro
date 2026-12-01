import {
    CANCEL_MESSAGE,
    EMOJI_OPTIONS,
    POSITION_OPTIONS,
    PREDEFINED_OPTIONS,
    PREDEFINED_PRESETS
} from "../constants/taggerOptions.js";
import {
    addTagToCurrentNote,
    addTagsToCurrentNote,
    alertUser,
    findCurrentNote,
    promptUser,
    setNoteName
} from "../api/amplenoteApi.js";
import {
    formatNoteNameWithEmoji,
    formatPredefinedNoteName,
    parseTagsList
} from "../utils/index.js";

/**
 * Handles the insertText plugin action to customize note title emojis and tags.
 * @param {object} app - Amplenote app interface.
 * @param {string} [noteUUID] - Active note UUID.
 * @returns {Promise<null|undefined>} Resolves to null on completion/error, or undefined if cancelled.
 */
export async function customizeNote(app, noteUUID) {
    try {
        const note = await findCurrentNote(app, noteUUID);
        if (!note) {
            await alertUser(app, "Could not find the active note.");
            return null;
        }

        const result = await promptUser(app, "Customize your note", [
            {
                label: "Select the tags (Max 10) to add to the Note!",
                type: "tags",
                limit: 10
            },
            {
                label: "Type a Tag to apply (Not Existing* / Existing) - (* - Preferred)",
                placeholder: "Your tag here",
                type: "string"
            },
            {
                label: "Select emoji",
                type: "select",
                options: EMOJI_OPTIONS
            },
            {
                label: "Select position",
                type: "select",
                options: POSITION_OPTIONS
            },
            {
                label: "Predefined Options (Advanced - Check+Modify Code Based on your Specific Requirments)",
                type: "select",
                options: PREDEFINED_OPTIONS
            }
        ]);

        if (!result) {
            await alertUser(app, CANCEL_MESSAGE);
            return;
        }

        const [multiTag, singleTag, emoji, position, predefined] = result;
        const targetUUID = note.uuid || noteUUID;

        if (emoji) {
            const updatedName = formatNoteNameWithEmoji(note.name, emoji, position);
            await setNoteName(app, note, updatedName);
        }

        if (multiTag) {
            const tagsArray = parseTagsList(multiTag);
            await addTagsToCurrentNote(app, tagsArray, targetUUID);
        }

        if (singleTag) {
            await addTagToCurrentNote(app, singleTag, targetUUID);
        }

        const hasCustomInputs = Boolean(singleTag || multiTag || emoji || position);
        if (!hasCustomInputs && predefined) {
            const preset = PREDEFINED_PRESETS[predefined];
            if (preset) {
                const updatedName = formatPredefinedNoteName(note.name, preset.prefix, preset.suffix);
                await setNoteName(app, note, updatedName);

                const predefinedTags = parseTagsList(preset.multiTags);
                await addTagsToCurrentNote(app, predefinedTags, targetUUID);
            }
        }

        return null;
    } catch (error) {
        console.error("customizeNote failed:", error);
        await alertUser(app, `Failed to customize note: ${error.message}`);
        return null;
    }
}
