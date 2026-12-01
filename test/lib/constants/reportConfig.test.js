import {
    AMPLENOTE_SEARCH_HELP_URL,
    CORRELATION_FORMAT_OPTIONS,
    GROUP_LINKS_MARKDOWN,
    GROUP_REPORT_NOTE,
    REPORT_TAG,
    TAG_LINKS_FOOTER,
    TAG_REPORT_NOTE
} from "../../../lib/constants/reportConfig.js";

describe("reportConfig constants", () => {
    describe("Happy Path", () => {
        it("defines all 5 correlation download formats", () => {
            expect(CORRELATION_FORMAT_OPTIONS.map(o => o.value)).toEqual([
                "report",
                "trend",
                "csv",
                "json",
                "txt"
            ]);
        });

        it("defines valid report note configs with shared report tag", () => {
            expect(GROUP_REPORT_NOTE.tags).toEqual([REPORT_TAG]);
            expect(TAG_REPORT_NOTE.tags).toEqual([REPORT_TAG]);
            expect(GROUP_REPORT_NOTE.settingKey).toBeTruthy();
            expect(TAG_REPORT_NOTE.settingKey).toBeTruthy();
        });

        it("embeds the shared Amplenote search help URL in markdown templates", () => {
            expect(GROUP_LINKS_MARKDOWN).toContain(AMPLENOTE_SEARCH_HELP_URL);
            expect(TAG_LINKS_FOOTER).toContain(AMPLENOTE_SEARCH_HELP_URL);
        });
    });
});
