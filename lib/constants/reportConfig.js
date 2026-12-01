/** Help documentation URL for Amplenote search, tag, and group queries. */
export const AMPLENOTE_SEARCH_HELP_URL = "https://www.amplenote.com/help/search_filter_tags_groups";

/** Radio options for Correlation Count Matrix export formats. */
export const CORRELATION_FORMAT_OPTIONS = [
    { label: "Document Report (Suggested)", value: "report" },
    { label: "Document Report - Trend", value: "trend" },
    { label: "CSV Table (Analysis)", value: "csv" },
    { label: "JSON", value: "json" },
    { label: "Matrix", value: "txt" }
];

/** Default tag applied to generated Tagger Pro report notes. */
export const REPORT_TAG = "-reports/-tagger-pro";

/** Persistent report note configuration for Group Clickable Links. */
export const GROUP_REPORT_NOTE = {
    name: "Group Clickable Links",
    tags: [REPORT_TAG],
    settingKey: "Group_Clickable_Links_UUID [Do not Edit!]"
};

/** Persistent report note configuration for Tag Clickable Links. */
export const TAG_REPORT_NOTE = {
    name: "Tag Clickable Links",
    tags: [REPORT_TAG],
    settingKey: "Tag_Clickable_Links_UUID [Do not Edit!]"
};

/** Markdown content for the Group Clickable Links note. */
export const GROUP_LINKS_MARKDOWN = `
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

/** Footer caveat appended to the Tag Clickable Links note. */
export const TAG_LINKS_FOOTER = `---
### Details<!-- {"collapsed":true} -->
**Caveat:**
- This brings only Tags which are linked to at least one amplenote. (Fetches all the Tags).
- If a Parent Tag does not contain any notes, then I have added a fix, still it does not do its best. 
\t- Hence having at least one note attached to all the Tags and in all levels, make sense in this case. Rest assured, should be working well.
**For more details:** [Search queries: tag, filter, and other queries](${AMPLENOTE_SEARCH_HELP_URL})
`;
