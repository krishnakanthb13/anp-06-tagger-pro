import { REPORT_TAG } from "./reportConfig.js";

export const CANCEL_MESSAGE = "Operation has been cancelled. Tata! Bye Bye! Cya!";

export const EMOJI_OPTIONS = [
    // None (default) — keeps the current title unchanged when no emoji is desired
    { label: "None", value: "" },

    // Task Status
    { label: "Task Status: ✅ Completed", value: "✅" },
    { label: "Task Status: ⚠️ Important", value: "⚠️" },
    { label: "Task Status: 🔴 Urgent", value: "🔴" },
    { label: "Task Status: 🟡 Pending", value: "🟡" },
    { label: "Task Status: 🟢 Done", value: "🟢" },
    { label: "Task Status: ⏳ In Progress", value: "⏳" },

    // Note Type
    { label: "Note Type: 📝 Note", value: "📝" },
    { label: "Note Type: 💡 Idea", value: "💡" },
    { label: "Note Type: 🔍 Review", value: "🔍" },
    { label: "Note Type: 📚 Research", value: "📚" },

    // Priority
    { label: "Priority: 📌 Pinned", value: "📌" },
    { label: "Priority: 🔒 Confidential", value: "🔒" },

    // Time Management
    { label: "Time Management: 📅 Scheduled", value: "📅" },
    { label: "Time Management: 🕒 Later", value: "🕒" },

    // Work and Personal
    { label: "Work: 💼 Work", value: "💼" },
    { label: "Work: 🎓 Study", value: "🎓" },
    { label: "Personal: 🏠 Home", value: "🏠" },
    { label: "Personal: 🛒 Shopping", value: "🛒" },
    { label: "Personal: ✈️ Travel", value: "✈️" },
    { label: "Personal: 🎉 Event", value: "🎉" },

    // Miscellaneous
    { label: "Miscellaneous: ⚙️ Settings", value: "⚙️" },
    { label: "Miscellaneous: 🌟 Highlight", value: "🌟" },
    { label: "Miscellaneous: 🎯 Goal", value: "🎯" },
    { label: "Miscellaneous: 🛠️ Maintenance", value: "🛠️" },
    { label: "Miscellaneous: 💬 Discussion", value: "💬" },
    { label: "Miscellaneous: 🚀 Launch", value: "🚀" }
];

export const POSITION_OPTIONS = [
    { label: "Prefix", value: "" },
    { label: "Suffix", value: "suffix" }
];

export const PREDEFINED_OPTIONS = [
    { label: "None", value: "" },
    { label: "Predefined Sample 1: Completed", value: "1" },
    { label: "Predefined Sample 2: Ideas", value: "2" },
    { label: "Predefined Sample 3: Travel Goals", value: "3" }
];

export const PREDEFINED_PRESETS = {
    "1": {
        prefix: "✅",
        suffix: "📝",
        multiTags: `${REPORT_TAG}/completed, ${REPORT_TAG}/reviewed`
    },
    "2": {
        prefix: "💡",
        suffix: undefined,
        multiTags: `${REPORT_TAG}/ideabox, ${REPORT_TAG}/ideas, ${REPORT_TAG}/thinking`
    },
    "3": {
        prefix: "🎯",
        suffix: "✈️",
        multiTags: `${REPORT_TAG}/travel, ${REPORT_TAG}/goals`
    }
};
