# Tagger Pro Plugin for Amplenote

An Amplenote productivity plugin for rapid note tagging, emoji title customization, tag co-occurrence correlation reporting, and clickable Markdown indexes for Amplenote groups and tags.

- **Install from Amplenote Plugin Directory:** [Tagger Pro Plugin](https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT)
- **Video Walkthrough:** [Watch on YouTube](https://youtu.be/WVe_-L4dWf0)

---

## Installation

### Option 1: One-Click Install (Recommended)
Install directly from the official Amplenote Plugin Directory: [Tagger Pro Plugin](https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT).

### Option 2: Manual Installation
1. **Create a Plugin Note**: Create a new note in Amplenote (e.g., named `Tagger Pro Plugin`).
2. **Setup Metadata Table**: At the very top of the note, create a table with the metadata and settings shown in the [Settings Table](#settings-table-for-plugin-note) below (recommended Material icon: `label`).
3. **Add Settings**: Include the two `setting` rows below the `icon` row (leave their values blank — the plugin populates them automatically on first run).
4. **Insert Code Block**: Below the table, create a single JavaScript code block (` ```javascript `).
5. **Paste Compiled Code**: Copy the contents of [build/tagger-pro.compiled.js](build/tagger-pro.compiled.js) and paste it inside that code block.
6. **Activate**: Open **Account Settings** -> **Plugins**, and select the plugin note you created.

---

## Settings Table (For Plugin Note)

| Field | Value |
| :--- | :--- |
| `name` | Tagger Pro |
| `description` | Customize note titles with emojis and tags, generate tag co-occurrence correlation matrices, and build clickable group/tag link indexes. |
| `icon` | label |
| `setting` | Group_Clickable_Links_UUID [Do not Edit!] |
| `setting` | Tag_Clickable_Links_UUID [Do not Edit!] |

### Settings Reference

- **`Group_Clickable_Links_UUID [Do not Edit!]`**: Automatically stores the UUID of the persistent `Group Clickable Links` note (tagged `-reports/-tagger-pro`) after first run.
- **`Tag_Clickable_Links_UUID [Do not Edit!]`**: Automatically stores the UUID of the persistent `Tag Clickable Links` note (tagged `-reports/-tagger-pro`) after first run.

---

## Usage

### Insert Text Command (`customizeNote`)

Trigger via `/` or `{` inside any note to open the **Customize your note** dialog:

1. **Select the tags (Max 10) to add to the Note!**: Pick up to 10 existing workspace tags.
2. **Type a Tag to apply (Not Existing\* / Existing)**: Enter a single tag name (ideal for creating a new tag on the fly).
3. **Select emoji**: Choose from `None` (leave the title unchanged) or one of 26 categorized emojis across Task Status, Note Type, Priority, Time Management, Work/Personal, and Miscellaneous.
4. **Select position**: Choose `Prefix` (prepends `<emoji> <noteName>`) or `Suffix` (appends `<noteName> <emoji>`). Position only takes effect when an emoji is selected.
5. **Predefined Options**: When no custom tags or emoji are entered, apply one of the built-in presets (or `None`):
   - `Predefined Sample 1: Completed` — Sets `✅<noteName>📝` and adds tags `-reports/-tagger-pro/completed`, `-reports/-tagger-pro/reviewed`.
   - `Predefined Sample 2: Ideas` — Sets `💡<noteName>` and adds tags `-reports/-tagger-pro/ideabox`, `-reports/-tagger-pro/ideas`, `-reports/-tagger-pro/thinking`.
   - `Predefined Sample 3: Travel Goals` — Sets `🎯<noteName>✈️` and adds tags `-reports/-tagger-pro/travel`, `-reports/-tagger-pro/goals`.

### App Options (`appOption`)

Run from the Amplenote command palette / app options menu:

- **`Correlation Count Matrix for Tags`**:
  - Prompts for optional **Include** tags (up to 10) or **Exclude** tags (up to 10; mutually exclusive — leave both blank to analyze all notes). Multiple excludes are AND-combined: a note is dropped if it carries any excluded tag (or a subtag of one).
  - Builds a symmetric tag co-occurrence matrix (diagonal = notes containing that tag) and downloads the selected format. If the workspace exceeds 200 unique tags, only the 200 most-used tags are included and a truncation notice is shown.
    - `Document Report (Suggested)` (`.txt` — non-zero matches grouped by tag)
    - `Document Report - Trend` (`.txt` — tag pairs ranked by highest match count)
    - `CSV Table (Analysis)` (`.csv` — RFC-4180 quoted matrix with spreadsheet formula guard)
    - `JSON` (`.json` — `{ variables, matrix }` payload)
    - `Matrix` (`.txt` — raw row vectors)
- **`Clickable Links for Groups`**:
  - Creates or updates the persistent `Group Clickable Links` note (`-reports/-tagger-pro`) containing direct links to Amplenote built-in search groups (Archived, Vault, Deleted, Active plugins, Task Lists, Un-tagged, Shared-notes, Creation-date, and Low-level queries) and navigates to it.
- **`Clickable Links for Tags`**:
  - Scans all notes, extracts unique tags (including synthesizing missing parent paths), builds a hierarchically ordered indented Markdown list of clickable `https://www.amplenote.com/notes?tag=...` links, updates the persistent `Tag Clickable Links` note (`-reports/-tagger-pro`), and navigates to it.

---

## Technical Details

`anp-06-tagger-pro` uses a modular ES module structure under `lib/` with strict `app.*` isolation:

```text
anp-06-tagger-pro/
├── tagger-pro.js                    # Slim plugin entry point exporting insertText & appOption
├── build/
│   └── tagger-pro.compiled.js       # IIFE-wrapped bundle compiled for Amplenote runtime
├── lib/
│   ├── api/
│   │   └── amplenoteApi.js          # Isolated wrappers for all app.* calls with error handling
│   ├── constants/
│   │   ├── reportConfig.js          # Report note metadata, format options, and Markdown templates
│   │   └── taggerOptions.js         # Emoji options, positions, predefined presets, and prompts
│   ├── features/
│   │   ├── index.js                 # Barrel exports for plugin command handlers
│   │   ├── clickableLinks.js        # Group & Tag clickable links report handlers
│   │   ├── correlationReport.js     # Correlation matrix export handler
│   │   └── customizeNote.js         # insertText note customization handler
│   ├── utils/
│   │   ├── index.js                 # Barrel exports for pure utilities
│   │   ├── correlationMatrix.js     # Co-occurrence matrix builder and report/CSV/JSON formatters
│   │   ├── noteFormatters.js        # Pure note title, tag list, and timestamp formatters
│   │   └── tagLinkBuilder.js        # Pure hierarchical tag-to-Markdown link generator
│   └── downloadFile.js              # Browser Blob download helper with URL cleanup
└── test/                            # Jest ESM unit & regression test suite (11 suites, 75 tests)
```

### Build & Test Commands

- **Bundle for Amplenote** (compiles ESM modules into an IIFE via `esbuild.js`):
  ```bash
  node esbuild.js 06
  ```
- **Run unit & regression tests**:
  ```powershell
  $env:NODE_OPTIONS="--experimental-vm-modules"; npx jest "anp-06-tagger-pro/test" --verbose
  ```

### Additional Documentation & License

- [Code Documentation](CODE_DOCUMENTATION.md) — Module responsibilities, API contracts, and build details.
- [Design Philosophy](DESIGN_PHILOSOPHY.md) — Architectural rationale and tag-handling decisions.
- [Security Audit](SECURITY.md) — Security review and post-fix verification.
- [Release Notes](RELEASE_NOTES.md) — Version history and changelogs.
- [License](LICENSE) — Licensed under the GNU General Public License v3.0 (GPL-3.0).
