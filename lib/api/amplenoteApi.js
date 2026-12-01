/**
 * Resolves the target note UUID from an explicit argument or app context.
 * @param {object} app - Amplenote app interface.
 * @param {string} [noteUUID] - Optional explicit note UUID.
 * @returns {string} Resolved note UUID.
 */
const resolveNoteUUID = (app, noteUUID) => {
    const targetUUID = noteUUID || app?.context?.noteUUID;
    if (!targetUUID) {
        throw new Error("Missing noteUUID in arguments and app.context.");
    }
    return targetUUID;
};

/**
 * Finds the note currently active in the Amplenote context or matching the supplied UUID.
 * @param {object} app - Amplenote app interface.
 * @param {string} [noteUUID] - Optional explicit note UUID fallback.
 * @returns {Promise<object|null>} The active note handle, or null if not found.
 */
export async function findCurrentNote(app, noteUUID) {
    try {
        const targetUUID = resolveNoteUUID(app, noteUUID);
        return await app.findNote({ uuid: targetUUID });
    } catch (error) {
        console.error("findCurrentNote failed:", error);
        throw error;
    }
}

/**
 * Displays a prompt dialog to the user.
 * @param {object} app - Amplenote app interface.
 * @param {string} title - Prompt dialog title.
 * @param {Array<object>} inputs - Prompt input field definitions.
 * @returns {Promise<Array|null>} Prompt result values or null if cancelled.
 */
export async function promptUser(app, title, inputs) {
    try {
        return await app.prompt(title, { inputs });
    } catch (error) {
        console.error(`promptUser ("${title}") failed:`, error);
        throw error;
    }
}

/**
 * Displays an alert message to the user.
 * @param {object} app - Amplenote app interface.
 * @param {string} message - Message to show.
 * @returns {Promise<void>}
 */
export async function alertUser(app, message) {
    try {
        await app.alert(message);
    } catch (error) {
        console.error("alertUser failed:", error);
    }
}

/**
 * Updates a note's title.
 * @param {object} app - Amplenote app interface.
 * @param {object} note - Target note handle.
 * @param {string} name - New note name.
 * @returns {Promise<void>}
 */
export async function setNoteName(app, note, name) {
    if (!note) {
        throw new Error("setNoteName requires a valid note handle.");
    }
    try {
        await app.setNoteName(note, name);
    } catch (error) {
        console.error("setNoteName failed:", error);
        throw error;
    }
}

/**
 * Adds a single tag to the note currently active in the Amplenote context.
 * @param {object} app - Amplenote app interface.
 * @param {string} tag - Tag name to add.
 * @param {string} [noteUUID] - Optional explicit note UUID.
 * @returns {Promise<void>}
 */
export async function addTagToCurrentNote(app, tag, noteUUID) {
    if (!tag) {
        return;
    }
    try {
        const targetUUID = resolveNoteUUID(app, noteUUID);
        await app.addNoteTag({ uuid: targetUUID }, tag);
    } catch (error) {
        console.error(`addTagToCurrentNote ("${tag}") failed:`, error);
        throw error;
    }
}

/**
 * Adds multiple tags sequentially to the current note, skipping empty entries.
 * @param {object} app - Amplenote app interface.
 * @param {string[]} tags - Tags to add.
 * @param {string} [noteUUID] - Optional explicit note UUID.
 * @returns {Promise<void>}
 */
export async function addTagsToCurrentNote(app, tags, noteUUID) {
    if (!Array.isArray(tags) || tags.length === 0) {
        return;
    }
    const targetUUID = resolveNoteUUID(app, noteUUID);
    for (const tag of tags) {
        if (tag) {
            await addTagToCurrentNote(app, tag, targetUUID);
        }
    }
}

/**
 * Filters notes by tag query list in parallel, or returns all notes when empty.
 * @param {object} app - Amplenote app interface.
 * @param {string[]} tagFilters - Tag filter queries.
 * @returns {Promise<Array<object>>} Matched notes.
 */
export async function fetchNotesByTagFilters(app, tagFilters) {
    try {
        if (!Array.isArray(tagFilters) || tagFilters.length === 0) {
            return (await app.filterNotes({})) ?? [];
        }

        const results = await Promise.all(
            tagFilters.map(tag => app.filterNotes({ tag }))
        );
        return results.flat();
    } catch (error) {
        console.error("fetchNotesByTagFilters failed:", error);
        throw error;
    }
}

/**
 * Fetches all notes in the workspace.
 * @param {object} app - Amplenote app interface.
 * @returns {Promise<Array<object>>} All notes.
 */
export async function fetchAllNotes(app) {
    try {
        return (await app.filterNotes({})) ?? [];
    } catch (error) {
        console.error("fetchAllNotes failed:", error);
        throw error;
    }
}

/**
 * Retrieves an existing persistent report note UUID from settings or creates a new one.
 * @param {object} app - Amplenote app interface.
 * @param {{ name: string, tags: string[], settingKey: string }} config - Report note metadata.
 * @returns {Promise<string>} Report note UUID.
 */
export async function getOrCreateReportNote(app, { name, tags, settingKey }) {
    try {
        const existingUUID = await app.settings?.[settingKey];
        if (existingUUID) {
            return existingUUID;
        }
        const newUUID = await app.createNote(name, tags);
        if (!newUUID) {
            throw new Error(`Failed to create report note "${name}".`);
        }
        await app.setSetting(settingKey, newUUID);
        return newUUID;
    } catch (error) {
        console.error(`getOrCreateReportNote ("${name}") failed:`, error);
        throw error;
    }
}

/**
 * Replaces a report note's content and navigates to it in Amplenote.
 * @param {object} app - Amplenote app interface.
 * @param {string} noteUUID - Target report note UUID.
 * @param {string} markdown - Markdown content to write.
 * @returns {Promise<void>}
 */
export async function writeAndNavigateToNote(app, noteUUID, markdown) {
    if (!noteUUID) {
        throw new Error("writeAndNavigateToNote requires a valid noteUUID.");
    }
    try {
        await app.replaceNoteContent({ uuid: noteUUID }, markdown);
        await app.navigate(`https://www.amplenote.com/notes/${noteUUID}`);
    } catch (error) {
        console.error(`writeAndNavigateToNote (${noteUUID}) failed:`, error);
        throw error;
    }
}
