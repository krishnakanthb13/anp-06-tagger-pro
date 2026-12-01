import {
    CANCEL_MESSAGE,
    EMOJI_OPTIONS,
    POSITION_OPTIONS,
    PREDEFINED_OPTIONS,
    PREDEFINED_PRESETS
} from "../../../lib/constants/taggerOptions.js";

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

        it("maps every non-empty predefined option value to a preset configuration", () => {
            for (const option of PREDEFINED_OPTIONS) {
                if (option.value === "") {
                    continue;
                }
                expect(PREDEFINED_PRESETS[option.value]).toBeDefined();
                expect(typeof PREDEFINED_PRESETS[option.value].multiTags).toBe("string");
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
