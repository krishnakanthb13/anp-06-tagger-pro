import {
    CANCEL_MESSAGE,
    EMOJI_OPTIONS,
    POSITION_OPTIONS,
    PREDEFINED_OPTIONS,
    PREDEFINED_PRESETS
} from "../../../lib/constants/taggerOptions.js";
import { REPORT_TAG } from "../../../lib/constants/reportConfig.js";

describe("taggerOptions constants", () => {
    describe("Happy Path", () => {
        it("defines non-empty cancel message and option lists", () => {
            expect(typeof CANCEL_MESSAGE).toBe("string");
            expect(CANCEL_MESSAGE.length).toBeGreaterThan(0);
            expect(EMOJI_OPTIONS).toHaveLength(27);
            expect(POSITION_OPTIONS).toEqual([
                { label: "Prefix", value: "" },
                { label: "Suffix", value: "suffix" }
            ]);
            expect(PREDEFINED_OPTIONS).toHaveLength(4);
        });

        it("leads emoji and predefined lists with a None (empty-value) option", () => {
            expect(EMOJI_OPTIONS[0]).toEqual({ label: "None", value: "" });
            expect(PREDEFINED_OPTIONS[0]).toEqual({ label: "None", value: "" });
        });

        it("maps every non-empty predefined option value to a preset configuration under REPORT_TAG", () => {
            for (const option of PREDEFINED_OPTIONS) {
                if (option.value === "") {
                    continue;
                }
                const preset = PREDEFINED_PRESETS[option.value];
                expect(preset).toBeDefined();
                expect(typeof preset.multiTags).toBe("string");
                const tags = preset.multiTags.split(",").map(tag => tag.trim());
                expect(tags.length).toBeGreaterThan(0);
                for (const tag of tags) {
                    expect(tag.startsWith(`${REPORT_TAG}/`)).toBe(true);
                }
            }
        });
    });

    describe("Edge Cases", () => {
        it("ensures all select options have label and value strings", () => {
            for (const option of [...EMOJI_OPTIONS, ...POSITION_OPTIONS, ...PREDEFINED_OPTIONS]) {
                expect(typeof option.label).toBe("string");
                expect(typeof option.value).toBe("string");
            }
        });
    });
});
