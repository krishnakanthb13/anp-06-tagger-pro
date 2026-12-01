import { jest } from "@jest/globals";
import {
    openGroupLinksReport,
    openTagLinksReport
} from "../../../lib/features/clickableLinks.js";
import {
    GROUP_LINKS_MARKDOWN,
    GROUP_REPORT_NOTE,
    TAG_REPORT_NOTE
} from "../../../lib/constants/reportConfig.js";

describe("clickableLinks feature", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe("openGroupLinksReport — Happy Path & Error Handling", () => {
        it("creates report note when missing, saves setting, writes markdown, and navigates", async () => {
            const app = {
                settings: {},
                findNote: jest.fn(),
                createNote: jest.fn().mockResolvedValue("group-uuid-1"),
                setSetting: jest.fn().mockResolvedValue(undefined),
                replaceNoteContent: jest.fn().mockResolvedValue(undefined),
                navigate: jest.fn().mockResolvedValue(undefined),
                alert: jest.fn().mockResolvedValue(undefined)
            };

            await openGroupLinksReport(app);

            expect(app.createNote).toHaveBeenCalledWith(
                GROUP_REPORT_NOTE.name,
                GROUP_REPORT_NOTE.tags
            );
            expect(app.setSetting).toHaveBeenCalledWith(
                GROUP_REPORT_NOTE.settingKey,
                "group-uuid-1"
            );
            expect(app.replaceNoteContent).toHaveBeenCalledWith(
                { uuid: "group-uuid-1" },
                GROUP_LINKS_MARKDOWN
            );
            expect(app.navigate).toHaveBeenCalledWith("https://www.amplenote.com/notes/group-uuid-1");
        });

        it("catches errors and alerts user", async () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
            const app = {
                settings: { [GROUP_REPORT_NOTE.settingKey]: "group-uuid-1" },
                findNote: jest.fn().mockResolvedValue({ uuid: "group-uuid-1" }),
                replaceNoteContent: jest.fn().mockRejectedValue(new Error("Write failed")),
                navigate: jest.fn(),
                alert: jest.fn().mockResolvedValue(undefined)
            };

            await openGroupLinksReport(app);
            expect(errorSpy).toHaveBeenCalled();
            expect(app.alert).toHaveBeenCalledWith(
                "Failed to open Group Clickable Links: Write failed"
            );
        });
    });

    describe("openTagLinksReport — Happy Path & Error Handling", () => {
        it("reuses existing note UUID, builds tag links markdown, and navigates", async () => {
            const app = {
                settings: { [TAG_REPORT_NOTE.settingKey]: "tag-uuid-9" },
                findNote: jest.fn().mockResolvedValue({ uuid: "tag-uuid-9" }),
                filterNotes: jest.fn().mockResolvedValue([{ tags: ["alpha/beta"] }]),
                createNote: jest.fn(),
                replaceNoteContent: jest.fn().mockResolvedValue(undefined),
                navigate: jest.fn().mockResolvedValue(undefined),
                alert: jest.fn().mockResolvedValue(undefined)
            };

            await openTagLinksReport(app);

            expect(app.createNote).not.toHaveBeenCalled();
            expect(app.replaceNoteContent).toHaveBeenCalledWith(
                { uuid: "tag-uuid-9" },
                expect.stringContaining("[alpha/beta](https://www.amplenote.com/notes?tag=alpha%2Fbeta)")
            );
            expect(app.navigate).toHaveBeenCalledWith("https://www.amplenote.com/notes/tag-uuid-9");
        });

        it("catches filterNotes failure and alerts user", async () => {
            const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
            const app = {
                settings: {},
                filterNotes: jest.fn().mockRejectedValue(new Error("Sync error")),
                alert: jest.fn().mockResolvedValue(undefined)
            };

            await openTagLinksReport(app);
            expect(errorSpy).toHaveBeenCalled();
            expect(app.alert).toHaveBeenCalledWith("Failed to open Tag Clickable Links: Sync error");
        });
    });
});
