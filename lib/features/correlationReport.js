import { CANCEL_MESSAGE } from "../constants/taggerOptions.js";
import { CORRELATION_FORMAT_OPTIONS } from "../constants/reportConfig.js";
import {
    alertUser,
    fetchNotesByTagFilters,
    promptUser
} from "../api/amplenoteApi.js";
import {
    buildCorrelationMatrix,
    formatCorrelationExport,
    getCurrentDateTime,
    parseTagsList
} from "../utils/index.js";
import { downloadFile } from "../downloadFile.js";

/**
 * Generates and downloads a tag co-occurrence correlation report in the chosen format.
 * @param {object} app - Amplenote app interface.
 * @returns {Promise<void>}
 */
export async function generateCorrelationReport(app) {
    try {
        const result = await promptUser(app, "Select details for Correlation Matrix for Tags", [
            { label: "Select the Tags to Include in Report (leave blank to consider all)", type: "tags", limit: 10 },
            { label: "Select the Tags to Exclude in Report (leave blank to consider all)", type: "tags", limit: 10 },
            {
                label: "Format to Download",
                type: "radio",
                options: CORRELATION_FORMAT_OPTIONS
            }
        ]);

        if (!result) {
            await alertUser(app, CANCEL_MESSAGE);
            return;
        }

        const [tagNames, tagNamesEx, downloadType] = result;
        const includedTags = parseTagsList(tagNames);
        const excludedTags = parseTagsList(tagNamesEx).map(tag => `^${tag}`);

        const hasIncludedTags = includedTags.length > 0;
        const hasExcludedTags = excludedTags.length > 0;

        if (hasIncludedTags && hasExcludedTags) {
            await alertUser(app, "Choose either Include or Exclude.");
            return;
        }

        const tagFilters = hasIncludedTags ? includedTags : excludedTags;
        const notes = await fetchNotesByTagFilters(app, tagFilters);

        const { variables, matrix, truncated } = buildCorrelationMatrix(notes);
        if (truncated) {
            await alertUser(
                app,
                `Too many unique tags for a full matrix. Only the ${variables.length} most-used tags are included.`
            );
        }

        const timestamp = getCurrentDateTime();
        const exportPayload = formatCorrelationExport(downloadType, variables, matrix, timestamp);

        if (!exportPayload) {
            await alertUser(app, "Please select a valid format to download.");
            return;
        }

        downloadFile(exportPayload.content, exportPayload.fileName, exportPayload.mimeType);
    } catch (error) {
        console.error("generateCorrelationReport failed:", error);
        await alertUser(app, `Failed to generate correlation report: ${error.message}`);
    }
}
