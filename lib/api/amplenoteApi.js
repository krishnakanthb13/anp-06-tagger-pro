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
 * Filters notes by tag query list, or returns all notes when empty.
 *
 * Include filters are OR-combined (a note matching any include filter is returned).
 * Negated filters (`^tag`) are applied as an AND intersection: the candidate notes
 * (all notes, or the include matches) are kept only if they carry NONE of the excluded
 * tags. Filtering on the returned `note.tags` is deterministic and treats a parent tag
 * exclusion as also excluding its subtags (`work` excludes `work/project`), mirroring
 * Amplenote's parent-tag semantics. Unioning separate `^a` and `^b` queries — the old
 * behavior — returned notes lacking only one of them, which is the opposite of exclude.
 * @param {object} app - Amplenote app interface.
 * @param {string[]} tagFilters - Tag filter queries (a leading `^` negates a tag).
 * @returns {Promise<Array<object>>} Matched notes.
 */
export async function fetchNotesByTagFilters(app, tagFilters) {
    try {
        if (!Array.isArray(tagFilters) || tagFilters.length === 0) {
            return (await app.filterNotes({})) ?? [];
        }

        const isNegated = (filter) => typeof filter === "string" && filter.startsWith("^");
        const excludedTags = tagFilters.filter(isNegated).map(filter => filter.slice(1).trim()).filter(Boolean);
        const includedTags = tagFilters.filter(filter => !isNegated(filter) && filter);

        let notes;
        if (includedTags.length === 0) {
            notes = (await app.filterNotes({})) ?? [];
        } else {
            const results = await Promise.all(
                includedTags.map(tag => app.filterNotes({ tag }))
            );
            notes = results.flat();
        }

        if (excludedTags.length === 0) {
            return notes;
        }

        const carriesExcludedTag = (note) => {
            const tags = Array.isArray(note?.tags) ? note.tags : [];
            return tags.some(tag =>
                excludedTags.some(excluded => tag === excluded || tag.startsWith(`${excluded}/`))
            );
        };

        return notes.filter(note => !carriesExcludedTag(note));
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
 * A stored UUID is validated via `findNote` so a deleted report note is transparently
 * recreated and its setting refreshed instead of leaving a dead handle that makes every
 * subsequent write silently fail.
 * @param {object} app - Amplenote app interface.
 * @param {{ name: string, tags: string[], settingKey: string }} config - Report note metadata.
 * @returns {Promise<string>} Report note UUID.
 */
export async function getOrCreateReportNote(app, { name, tags, settingKey }) {
    try {
        const existingUUID = app.settings?.[settingKey];
        if (existingUUID && await app.findNote({ uuid: existingUUID })) {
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
 * Resolves the canonical app URL for a note, falling back to the standard notes URL when
 * the `getNoteURL` API is unavailable.
 * @param {object} app - Amplenote app interface.
 * @param {string} noteUUID - Target note UUID.
 * @returns {Promise<string>} Note URL usable with `app.navigate`.
 */
async function resolveNoteURL(app, noteUUID) {
    if (typeof app.getNoteURL === "function") {
        const url = await app.getNoteURL({ uuid: noteUUID });
        if (url) {
            return url;
        }
    }
    return `https://www.amplenote.com/notes/${noteUUID}`;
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
        await app.navigate(await resolveNoteURL(app, noteUUID));
    } catch (error) {
        console.error(`writeAndNavigateToNote (${noteUUID}) failed:`, error);
        throw error;
    }
}
