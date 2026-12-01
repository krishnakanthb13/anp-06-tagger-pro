(() => {
// anp-06-tagger-pro/lib/constants/reportConfig.js
var AMPLENOTE_SEARCH_HELP_URL = "https://www.amplenote.com/help/search_filter_tags_groups";
var CORRELATION_FORMAT_OPTIONS = [
  { label: "Document Report (Suggested)", value: "report" },
  { label: "Document Report - Trend", value: "trend" },
  { label: "CSV Table (Analysis)", value: "csv" },
  { label: "JSON", value: "json" },
  { label: "Matrix", value: "txt" }
];
var REPORT_TAG = "-reports/-tagger-pro";
var GROUP_REPORT_NOTE = {
  name: "Group Clickable Links",
  tags: [REPORT_TAG],
  settingKey: "Group_Clickable_Links_UUID [Do not Edit!]"
};
var TAG_REPORT_NOTE = {
  name: "Tag Clickable Links",
  tags: [REPORT_TAG],
  settingKey: "Tag_Clickable_Links_UUID [Do not Edit!]"
};
var GROUP_LINKS_MARKDOWN = `
---
### Grouped-folders
- **[Archived](https://www.amplenote.com/notes?group=archived)**: Notes that have been archived or auto-archived.
- **[Vault Notes](https://www.amplenote.com/notes?group=vault)**: Encrypted notes.
- **[Deleted Notes](https://www.amplenote.com/notes?group=deleted)**: Notes that have been deleted in the past 30 days.
- **[Active plugin notes](https://www.amplenote.com/notes?group=plugin)**: Notes that represent currently active plugins.
### Notes-contain-tasks
- **[Task Lists](https://www.amplenote.com/notes?group=taskLists)**: Notes that contain tasks inside them.
### Notes-untagged
- **[Un-tagged](https://www.amplenote.com/notes?group=untagged)**: Notes that are not assigned any tag.
### Shared-notes
- **[Created by me](https://www.amplenote.com/notes?group=created)**: Notes that have been created by the current user.
- **[Shared publicly](https://www.amplenote.com/notes?group=public)**: Notes that have been published to the web via a public URL.
- **[Shared notes](https://www.amplenote.com/notes?group=shared)**: Notes created by anyone that are shared with at least another user.
- **[Notes shared with me](https://www.amplenote.com/notes?group=shareReceived)**: Notes that have been created by others but shared with the current user.
- **[Notes not created by me](https://www.amplenote.com/notes?group=notCreated)**: Notes that have been created by others but shared with the current user.
- **[Notes I shared with others](https://www.amplenote.com/notes?group=shareSent)**: Notes created by the current user and shared with others.
### Creation-date
- **[This week](https://www.amplenote.com/notes?group=thisWeek)**: Notes that have been created some time over the previous 7 days.
- **[Today](https://www.amplenote.com/notes?group=today)**: Notes that have been edited in the current day.
### Low-level-queries
- **[Notes Saving](https://www.amplenote.com/notes?group=saving)**: Notes that have pending changes to push to the server.
- **[Notes Downloading](https://www.amplenote.com/notes?group=stale)**: Notes that have pending changes to pull from the server.
- **[Notes Indexing](https://www.amplenote.com/notes?group=indexing)**: Notes that are currently being indexed for search locally.
---
### Details<!-- {"collapsed":true} -->
This Markdown format presents the data clearly, with **Categories** as headers and each option having a link and description.
**Options** first with **Markdown links**, followed by the **description**, and use **categories** as headers.
**For more details:** [Search queries: tag, filter, and other queries](${AMPLENOTE_SEARCH_HELP_URL})
`;
var TAG_LINKS_FOOTER = `---
### Details<!-- {"collapsed":true} -->
**Caveat:**
- This brings only Tags which are linked to at least one amplenote. (Fetches all the Tags).
- If a Parent Tag does not contain any notes, then I have added a fix, still it does not do its best. 
	- Hence having at least one note attached to all the Tags and in all levels, make sense in this case. Rest assured, should be working well.
**For more details:** [Search queries: tag, filter, and other queries](${AMPLENOTE_SEARCH_HELP_URL})
`;

// anp-06-tagger-pro/lib/constants/taggerOptions.js
var CANCEL_MESSAGE = "Operation has been cancelled. Tata! Bye Bye! Cya!";
var EMOJI_OPTIONS = [
  // None (default) — keeps the current title unchanged when no emoji is desired
  { label: "None", value: "" },
  // Task Status
  { label: "Task Status: \u2705 Completed", value: "\u2705" },
  { label: "Task Status: \u26A0\uFE0F Important", value: "\u26A0\uFE0F" },
  { label: "Task Status: \u{1F534} Urgent", value: "\u{1F534}" },
  { label: "Task Status: \u{1F7E1} Pending", value: "\u{1F7E1}" },
  { label: "Task Status: \u{1F7E2} Done", value: "\u{1F7E2}" },
  { label: "Task Status: \u23F3 In Progress", value: "\u23F3" },
  // Note Type
  { label: "Note Type: \u{1F4DD} Note", value: "\u{1F4DD}" },
  { label: "Note Type: \u{1F4A1} Idea", value: "\u{1F4A1}" },
  { label: "Note Type: \u{1F50D} Review", value: "\u{1F50D}" },
  { label: "Note Type: \u{1F4DA} Research", value: "\u{1F4DA}" },
  // Priority
  { label: "Priority: \u{1F4CC} Pinned", value: "\u{1F4CC}" },
  { label: "Priority: \u{1F512} Confidential", value: "\u{1F512}" },
  // Time Management
  { label: "Time Management: \u{1F4C5} Scheduled", value: "\u{1F4C5}" },
  { label: "Time Management: \u{1F552} Later", value: "\u{1F552}" },
  // Work and Personal
  { label: "Work: \u{1F4BC} Work", value: "\u{1F4BC}" },
  { label: "Work: \u{1F393} Study", value: "\u{1F393}" },
  { label: "Personal: \u{1F3E0} Home", value: "\u{1F3E0}" },
  { label: "Personal: \u{1F6D2} Shopping", value: "\u{1F6D2}" },
  { label: "Personal: \u2708\uFE0F Travel", value: "\u2708\uFE0F" },
  { label: "Personal: \u{1F389} Event", value: "\u{1F389}" },
  // Miscellaneous
  { label: "Miscellaneous: \u2699\uFE0F Settings", value: "\u2699\uFE0F" },
  { label: "Miscellaneous: \u{1F31F} Highlight", value: "\u{1F31F}" },
  { label: "Miscellaneous: \u{1F3AF} Goal", value: "\u{1F3AF}" },
  { label: "Miscellaneous: \u{1F6E0}\uFE0F Maintenance", value: "\u{1F6E0}\uFE0F" },
  { label: "Miscellaneous: \u{1F4AC} Discussion", value: "\u{1F4AC}" },
  { label: "Miscellaneous: \u{1F680} Launch", value: "\u{1F680}" }
];
var POSITION_OPTIONS = [
  { label: "Prefix", value: "" },
  { label: "Suffix", value: "suffix" }
];
var PREDEFINED_OPTIONS = [
  { label: "None", value: "" },
  { label: "Predefined Sample 1: Completed", value: "1" },
  { label: "Predefined Sample 2: Ideas", value: "2" },
  { label: "Predefined Sample 3: Travel Goals", value: "3" }
];
var PREDEFINED_PRESETS = {
  "1": {
    prefix: "\u2705",
    suffix: "\u{1F4DD}",
    multiTags: `${REPORT_TAG}/completed, ${REPORT_TAG}/reviewed`
  },
  "2": {
    prefix: "\u{1F4A1}",
    suffix: void 0,
    multiTags: `${REPORT_TAG}/ideabox, ${REPORT_TAG}/ideas, ${REPORT_TAG}/thinking`
  },
  "3": {
    prefix: "\u{1F3AF}",
    suffix: "\u2708\uFE0F",
    multiTags: `${REPORT_TAG}/travel, ${REPORT_TAG}/goals`
  }
};

// anp-06-tagger-pro/lib/api/amplenoteApi.js
var resolveNoteUUID = (app, noteUUID) => {
  const targetUUID = noteUUID || app?.context?.noteUUID;
  if (!targetUUID) {
    throw new Error("Missing noteUUID in arguments and app.context.");
  }
  return targetUUID;
};
async function findCurrentNote(app, noteUUID) {
  try {
    const targetUUID = resolveNoteUUID(app, noteUUID);
    return await app.findNote({ uuid: targetUUID });
  } catch (error) {
    console.error("findCurrentNote failed:", error);
    throw error;
  }
}
async function promptUser(app, title, inputs) {
  try {
    return await app.prompt(title, { inputs });
  } catch (error) {
    console.error(`promptUser ("${title}") failed:`, error);
    throw error;
  }
}
async function alertUser(app, message) {
  try {
    await app.alert(message);
  } catch (error) {
    console.error("alertUser failed:", error);
  }
}
async function setNoteName(app, note, name) {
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
async function addTagToCurrentNote(app, tag, noteUUID) {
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
async function addTagsToCurrentNote(app, tags, noteUUID) {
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
async function fetchNotesByTagFilters(app, tagFilters) {
  try {
    if (!Array.isArray(tagFilters) || tagFilters.length === 0) {
      return await app.filterNotes({}) ?? [];
    }
    const isNegated = (filter) => typeof filter === "string" && filter.startsWith("^");
    const excludedTags = tagFilters.filter(isNegated).map((filter) => filter.slice(1).trim()).filter(Boolean);
    const includedTags = tagFilters.filter((filter) => !isNegated(filter) && filter);
    let notes;
    if (includedTags.length === 0) {
      notes = await app.filterNotes({}) ?? [];
    } else {
      const results = await Promise.all(
        includedTags.map((tag) => app.filterNotes({ tag }))
      );
      notes = results.flat();
    }
    if (excludedTags.length === 0) {
      return notes;
    }
    const carriesExcludedTag = (note) => {
      const tags = Array.isArray(note?.tags) ? note.tags : [];
      return tags.some(
        (tag) => excludedTags.some((excluded) => tag === excluded || tag.startsWith(`${excluded}/`))
      );
    };
    return notes.filter((note) => !carriesExcludedTag(note));
  } catch (error) {
    console.error("fetchNotesByTagFilters failed:", error);
    throw error;
  }
}
async function fetchAllNotes(app) {
  try {
    return await app.filterNotes({}) ?? [];
  } catch (error) {
    console.error("fetchAllNotes failed:", error);
    throw error;
  }
}
async function getOrCreateReportNote(app, { name, tags, settingKey }) {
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
async function resolveNoteURL(app, noteUUID) {
  if (typeof app.getNoteURL === "function") {
    const url = await app.getNoteURL({ uuid: noteUUID });
    if (url) {
      return url;
    }
  }
  return `https://www.amplenote.com/notes/${noteUUID}`;
}
async function writeAndNavigateToNote(app, noteUUID, markdown) {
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

// anp-06-tagger-pro/lib/utils/noteFormatters.js
function formatNoteNameWithEmoji(noteName, emoji, position = "") {
  const safeName = noteName ?? "";
  if (!emoji) {
    return safeName;
  }
  return position === "suffix" ? `${safeName} ${emoji}` : `${emoji} ${safeName}`;
}
function formatPredefinedNoteName(noteName, prefix = "", suffix = "") {
  const safeName = noteName ?? "";
  const safePrefix = prefix ?? "";
  const safeSuffix = suffix ?? "";
  return `${safePrefix}${safeName}${safeSuffix}`;
}
function parseTagsList(input) {
  if (Array.isArray(input)) {
    return input.map((tag) => tag === null || tag === void 0 ? "" : String(tag).trim()).filter(Boolean);
  }
  if (typeof input !== "string" || !input.trim()) {
    return [];
  }
  return input.split(",").map((tag) => tag.trim()).filter(Boolean);
}
function getCurrentDateTime(now = /* @__PURE__ */ new Date()) {
  const date = now instanceof Date && !Number.isNaN(now.getTime()) ? now : /* @__PURE__ */ new Date();
  const pad = (value) => String(value).padStart(2, "0");
  const YYYYMMDD = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
  const HHMMSS = `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
  return { YYYYMMDD, HHMMSS };
}

// anp-06-tagger-pro/lib/utils/correlationMatrix.js
var DEFAULT_MAX_TAGS = 200;
function buildCorrelationMatrix(notes, maxTags = DEFAULT_MAX_TAGS) {
  const safeNotes = Array.isArray(notes) ? notes : [];
  const allTags = safeNotes.map((note) => Array.isArray(note?.tags) ? note.tags : []);
  const frequency = /* @__PURE__ */ new Map();
  for (const combo of allTags) {
    for (const tag of new Set(combo)) {
      frequency.set(tag, (frequency.get(tag) ?? 0) + 1);
    }
  }
  const limit = Number.isFinite(maxTags) && maxTags > 0 ? maxTags : Infinity;
  let variables = Array.from(frequency.keys()).sort();
  let truncated = false;
  if (variables.length > limit) {
    variables = Array.from(frequency.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit).map(([tag]) => tag).sort();
    truncated = true;
  }
  const tagIndexMap = new Map(variables.map((tag, index) => [tag, index]));
  const matrix = Array.from({ length: variables.length }, () => Array(variables.length).fill(0));
  for (const combo of allTags) {
    const unique = Array.from(new Set(combo));
    for (const tag of unique) {
      const index = tagIndexMap.get(tag);
      if (index !== void 0) {
        matrix[index][index] += 1;
      }
    }
    for (let i = 0; i < unique.length; i++) {
      const rowIndex = tagIndexMap.get(unique[i]);
      if (rowIndex === void 0) {
        continue;
      }
      for (let j = i + 1; j < unique.length; j++) {
        const colIndex = tagIndexMap.get(unique[j]);
        if (colIndex === void 0) {
          continue;
        }
        matrix[rowIndex][colIndex] += 1;
        matrix[colIndex][rowIndex] += 1;
      }
    }
  }
  return { variables, matrix, truncated };
}
function generateTextReport(variables, matrix) {
  if (!Array.isArray(variables) || !Array.isArray(matrix)) {
    return "";
  }
  const sections = [];
  variables.forEach((tag, i) => {
    const row = matrix[i] ?? [];
    const matches = [];
    row.forEach((count, j) => {
      if (count > 0) {
        matches.push(`${variables[j]}: ${count}`);
      }
    });
    if (matches.length > 0) {
      sections.push(`- Tag: ${tag}
Match:
${matches.join("\n")}`);
    }
  });
  return sections.length > 0 ? `${sections.join("\n\n")}

` : "";
}
function generateTrendReport(variables, matrix) {
  if (!Array.isArray(variables) || !Array.isArray(matrix)) {
    return "Trend of highest match counts:\n\n";
  }
  const trends = [];
  for (let i = 0; i < variables.length; i++) {
    const row = matrix[i] ?? [];
    for (let j = i + 1; j < variables.length; j++) {
      if (row[j] > 0) {
        trends.push({
          pair: [variables[i], variables[j]],
          count: row[j]
        });
      }
    }
  }
  trends.sort((a, b) => b.count - a.count);
  const lines = trends.map((trend, index) => `- ${index + 1} - ${trend.pair.join(", ")}: ${trend.count}`);
  return `Trend of highest match counts:

${lines.length > 0 ? `${lines.join("\n")}
` : ""}`;
}
var buildExportFileName = (label, { YYYYMMDD, HHMMSS }, extension) => `Correlation count matrix (${label}) ${YYYYMMDD}-${HHMMSS}.${extension}`;
var formatCsvTagCell = (tag) => {
  const prefixed = `'${String(tag ?? "")}`;
  if (/[",\r\n]/.test(prefixed)) {
    return `"${prefixed.replace(/"/g, '""')}"`;
  }
  return prefixed;
};
var EXPORT_FORMATTERS = {
  csv: {
    label: "Tags CSV Table",
    extension: "csv",
    mimeType: "text/csv",
    buildContent: (variables, matrix) => {
      const header = ["Tags", ...variables.map(formatCsvTagCell)].join(",");
      const rows = matrix.map((row, i) => [formatCsvTagCell(variables[i]), ...row].join(","));
      return [header, ...rows].join("\n");
    }
  },
  json: {
    label: "Tags JSON",
    extension: "json",
    mimeType: "application/json",
    buildContent: (variables, matrix) => JSON.stringify({ variables, matrix }, null, 2)
  },
  txt: {
    label: "Tags Matrix",
    extension: "txt",
    mimeType: "text/plain",
    buildContent: (variables, matrix) => {
      const rows = matrix.map((row, i) => `${variables[i]} -> ${row.join(" ")}`);
      return ["Matrix Representation:", ...rows].join("\n");
    }
  },
  report: {
    label: "Tag Match Report",
    extension: "txt",
    mimeType: "text/plain",
    buildContent: (variables, matrix) => generateTextReport(variables, matrix)
  },
  trend: {
    label: "Tag Match Trend",
    extension: "txt",
    mimeType: "text/plain",
    buildContent: (variables, matrix) => generateTrendReport(variables, matrix)
  }
};
function formatCorrelationExport(downloadType, variables, matrix, timestamp) {
  const formatter = EXPORT_FORMATTERS[downloadType];
  if (!formatter) {
    return null;
  }
  return {
    content: formatter.buildContent(variables ?? [], matrix ?? []),
    fileName: buildExportFileName(formatter.label, timestamp, formatter.extension),
    mimeType: formatter.mimeType
  };
}

// anp-06-tagger-pro/lib/utils/tagLinkBuilder.js
var escapeMarkdownLabel = (text) => text.replace(/\\/g, "\\\\").replace(/\[/g, "\\[").replace(/\]/g, "\\]");
function formatTagToMarkdownLink(tag) {
  if (typeof tag !== "string" || !tag.trim()) {
    return "";
  }
  const formattedUrl = `https://www.amplenote.com/notes?tag=${encodeURIComponent(tag.trim())}`;
  const indentLevel = tag.split("/").length - 1;
  const indent = "  ".repeat(indentLevel);
  return `${indent}- [${escapeMarkdownLabel(tag)}](${formattedUrl})`;
}
function buildTagLinksMarkdown(notes, footerTemplate = "") {
  const safeNotes = Array.isArray(notes) ? notes : [];
  const noteTags = Array.from(
    new Set(safeNotes.flatMap((note) => Array.isArray(note?.tags) ? note.tags : []))
  );
  const existingTagSet = new Set(noteTags);
  const allTags = new Set(noteTags);
  for (const tag of noteTags) {
    const parts = tag.split("/");
    let parentPath = "";
    for (const part of parts) {
      parentPath += `${part}/`;
      const trimmedPath = parentPath.slice(0, -1);
      if (!existingTagSet.has(trimmedPath)) {
        allTags.add(trimmedPath);
      }
    }
  }
  const orderedTags = Array.from(allTags).sort(
    (a, b) => a.localeCompare(b, void 0, { numeric: true, sensitivity: "base" })
  );
  const finalMarkdownLinks = orderedTags.map((tag) => formatTagToMarkdownLink(tag)).filter(Boolean).join("\n");
  return `
---
${finalMarkdownLinks}
${footerTemplate}`;
}

// anp-06-tagger-pro/lib/features/customizeNote.js
async function customizeNote(app, noteUUID) {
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
      return null;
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
    const hasCustomInputs = Boolean(singleTag || multiTag || emoji);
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

// anp-06-tagger-pro/lib/downloadFile.js
function downloadFile(data, fileName, type) {
  if (typeof document === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined") {
    console.error("downloadFile: Browser DOM APIs are unavailable in this environment.");
    return false;
  }
  const blob = new Blob([data ?? ""], { type });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  try {
    link.href = objectUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    return true;
  } finally {
    if (link.parentNode) {
      link.parentNode.removeChild(link);
    }
    const revoke = () => URL.revokeObjectURL(objectUrl);
    if (typeof setTimeout === "function") {
      setTimeout(revoke, 0);
    } else {
      revoke();
    }
  }
}

// anp-06-tagger-pro/lib/features/correlationReport.js
async function generateCorrelationReport(app) {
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
    const excludedTags = parseTagsList(tagNamesEx).map((tag) => `^${tag}`);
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

// anp-06-tagger-pro/lib/features/clickableLinks.js
async function openGroupLinksReport(app) {
  try {
    const groupNoteUUID = await getOrCreateReportNote(app, GROUP_REPORT_NOTE);
    if (!groupNoteUUID) {
      await alertUser(app, "Unable to locate or create the Group Clickable Links note.");
      return;
    }
    await writeAndNavigateToNote(app, groupNoteUUID, GROUP_LINKS_MARKDOWN);
  } catch (error) {
    console.error("openGroupLinksReport failed:", error);
    await alertUser(app, `Failed to open Group Clickable Links: ${error.message}`);
  }
}
async function openTagLinksReport(app) {
  try {
    const notes = await fetchAllNotes(app);
    const tagMarkdown = buildTagLinksMarkdown(notes, TAG_LINKS_FOOTER);
    const tagNoteUUID = await getOrCreateReportNote(app, TAG_REPORT_NOTE);
    if (!tagNoteUUID) {
      await alertUser(app, "Unable to locate or create the Tag Clickable Links note.");
      return;
    }
    await writeAndNavigateToNote(app, tagNoteUUID, tagMarkdown);
  } catch (error) {
    console.error("openTagLinksReport failed:", error);
    await alertUser(app, `Failed to open Tag Clickable Links: ${error.message}`);
  }
}

// anp-06-tagger-pro/tagger-pro.js
var tagger_pro_default = {
  insertText: customizeNote,
  appOption: {
    "Correlation Count Matrix for Tags": generateCorrelationReport,
    "Clickable Links for Groups": openGroupLinksReport,
    "Clickable Links for Tags": openTagLinksReport
  }
};


return tagger_pro_default;
})()