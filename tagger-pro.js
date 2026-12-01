/**
 * @file tagger-pro.js
 * @description Main entry point for the Tagger Pro Amplenote plugin.
 */
import {
    customizeNote,
    generateCorrelationReport,
    openGroupLinksReport,
    openTagLinksReport
} from "./lib/features/index.js";

/**
 * Amplenote plugin definition for Tagger Pro.
 * @type {object}
 */
export default {
    insertText: customizeNote,
    appOption: {
        "Correlation Count Matrix for Tags": generateCorrelationReport,
        "Clickable Links for Groups": openGroupLinksReport,
        "Clickable Links for Tags": openTagLinksReport
    }
};
