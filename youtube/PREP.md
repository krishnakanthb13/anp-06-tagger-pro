# YouTube Video Preparation (PREP.md)

This document contains packaging metadata, a Gemini 3.8 Flash TTS director prompt, and a synchronized fact-based walkthrough script to produce a video for the **Tagger Pro Plugin** (`v0.0.16`) in Amplenote.

- **Published Video:** https://youtu.be/WVe_-L4dWf0
- **Install Plugin:** https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT

---

## 1. Packaging Metadata

### Title Options
* **Option A (Clear & Direct):** How to Use the Tagger Pro Plugin in Amplenote
* **Option B (Benefit-driven):** Organize & Analyze Your Amplenote Tags Faster with Tagger Pro!

### Thumbnail Plan
- **Background:** Use Amplenote's dark mode color (`#1E1E1E`) as the solid background color.
- **Text Formatting:**
  - **"AMPLENOTE PLUGIN:"** in uppercase, using a vibrant Amplenote blue (`#007AFF`), aligned to the center.
  - **TAGGER PRO** placed immediately below it in stark white, extra-large, bold typography.
- **Visual/Icon:** Place the official Amplenote logo/icon in the bottom right corner of the thumbnail.

### Description

🏷️ COMPLETE GUIDE TO THE TAGGER PRO PLUGIN FOR AMPLENOTE

A straightforward, fact-based walkthrough of the Tagger Pro plugin (`v0.0.16`) for Amplenote. In this video, we cover every feature Tagger Pro adds to your workspace—from quick emoji title customization, tag additions, and one-click presets to workspace-wide tag correlation reports and clickable group and tag index notes.

Whether you want cleaner visual titles across your notes, deeper insight into how your tags overlap, or instant one-click access to Amplenote search filters, this plugin keeps your tagging workflow fast and organized.

🔗 ESSENTIAL LINKS & RESOURCES
* Install Tagger Pro Plugin: https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT
* GitHub Repo: https://github.com/krishnakanthb13/anp-06-tagger-pro
* Try Amplenote (Sign Up): https://www.amplenote.com/signup?ref=7JGSMI4H0
* Explore My Amplenote Plugins: https://krishnakanthb13.github.io/A/
* Alternative Plugins Page: https://public.amplenote.com/Y3dy91/krishna-plugins
* Browse Official Amplenote Plugins: https://www.amplenote.com/plugins
* Support My Work & Development: https://krishnakanthb13.github.io/S/

⏱️ VIDEO TIMESTAMPS
0:00 - Introduction & Overview
0:30 - Settings & Persistent Note UUIDs
1:05 - Note Customization (Emojis, Tags & Predefined Presets)
2:25 - Correlation Count Matrix for Tags (Filters & Exports)
3:29 - Clickable Links for Groups
4:03 - Clickable Links for Tags
4:37 - Wrap-Up & Resources

📋 FEATURE BREAKDOWN

NOTE CUSTOMIZATION (INSERT TEXT COMMAND)
* Multi-Tag & Single-Tag Application: Pick up to 10 existing tags from your workspace or type a new tag on the fly to apply directly to the current note.
* Categorized Emoji Picker: Choose "None" to keep the title unchanged or pick from 26 emojis across Task Status, Note Type, Priority, Time Management, Work & Personal, and Miscellaneous.
* Prefix or Suffix Placement: Choose whether your selected emoji appears before or after the note title.
* Predefined Presets: Apply one-click presets (Sample 1: Completed, Sample 2: Ideas, or Sample 3: Travel Goals) that update the note title with emojis and assign organized tags under `-reports/-tagger-pro/`.

CORRELATION COUNT MATRIX FOR TAGS
* Include or Exclude Filters: Focus your analysis on up to 10 included tags, exclude up to 10 tags (including their subtags), or leave both blank to analyze your entire workspace.
* Five Export Formats: Download results as a Document Report (`.txt`), Trend Report (`.txt`), CSV Table (`.csv`), JSON (`.json`), or raw Matrix (`.txt`).
* Smart Tag Cap: Retains the 200 most-used tags with a user notice if a workspace exceeds 200 unique tags.

CLICKABLE LINKS FOR GROUPS & TAGS
* Clickable Links for Groups: Generates and opens a persistent `Group Clickable Links` note (`-reports/-tagger-pro`) with direct links to Amplenote search groups (Archived, Vault, Deleted, Active plugins, Task Lists, Un-tagged, Shared-notes, Creation-date, and Low-level queries).
* Clickable Links for Tags: Scans all notes, builds a hierarchically ordered indented list of clickable tag search links (synthesizing missing parent paths directly above their children), and opens the persistent `Tag Clickable Links` note (`-reports/-tagger-pro`).

#Amplenote #PKM #ProductivityTools #NoteTaking #TagManagement #Workflow #OpenSource

---

## 2. Gemini 3.8 Flash TTS Director Prompt

Use this prompt block directly in **Google AI Studio** (Speech / Audio generation workspace) or via the **Gemini API** using `gemini-3.8-flash-tts` or `gemini-3.8-flash-lite-tts`:

```text
AUDIO PROFILE:
Voice: Professional, friendly software developer and educator; clear, neutral American accent; calm, articulate, and engaging cadence.

SCENE:
Quiet recording studio, close-mic screencast narration with clean room tone and zero echo.

DIRECTOR'S NOTES:
Keep delivery conversational and factual without hype or exaggeration.
Insert a deliberate pause after feature titles and topic transitions.
Enunciate technical acronyms as separate letters: C-S-V, J-S-O-N, U-U-I-D, U-R-L.
Do not read markdown symbols or raw curly braces aloud.

TRANSCRIPT:
[warmly] Hello everyone! In this video, we are walking through the Tagger Pro plugin for Amplenote. If you rely on tags to organize your notes, Tagger Pro gives you a faster way to customize note titles with emojis, apply multiple tags or built-in presets, analyze how your tags co-occur across your workspace, and generate clickable index notes for groups and tags. You can grab it directly from the Amplenote Plugin Marketplace.

<long pause>

[clear enunciate] Let's start with settings. When you open the plugin's settings menu, you will see two fields: Group Clickable Links U-U-I-D Do not Edit, and Tag Clickable Links U-U-I-D Do not Edit. You do not need to type anything into these fields. The first time you generate a Group or Tag links report note, the plugin automatically saves that note's unique U-U-I-D here so it can reopen and refresh the exact same note later. If that report note ever gets deleted, running the command again automatically creates a fresh note and updates the setting.

<long pause>

[confident] Moving on to our first feature: Note Customization. Inside any note, you can trigger it by typing open brace, Tagger Pro, close brace, or selecting the insert text slash command. This opens the Customize your note dialog with five inputs. First, you can select up to ten existing tags from your workspace. Second, you can type a single new or existing tag to apply right away. Third, you can pick an emoji from twenty-six categorized options across Task Status, Note Type, Priority, Time Management, Work and Personal, and Miscellaneous, or leave it on None to keep your note title unchanged. Fourth, you can choose Prefix or Suffix to decide where that selected emoji goes. And fifth, if you leave the custom tag fields and emoji set to None, you can choose one of three Predefined Options: Sample One for Completed, Sample Two for Ideas, or Sample Three for Travel Goals. Each preset adds matching emojis to your title and applies organized tags neatly nested under minus reports slash minus tagger pro, while leaving any tags you selected or typed manually completely untouched. If you cancel the dialog, a quick alert confirms nothing was changed.

<long pause>

[clear enunciate] Next, let's look at the Correlation Count Matrix for Tags in the app options menu. This feature helps you see which tags appear together across your notes. When you run it, a prompt asks for up to ten tags to include, or up to ten tags to exclude—and if you pick both at once, it alerts you to choose either include or exclude. Leaving both blank analyzes every note in your workspace. When excluding multiple tags, notes are only kept if they have none of those excluded tags or any of their subtags. Next, pick one of five download formats: Document Report for non-zero matches per tag, Trend Report for the highest-ranking tag pairs, C-S-V Table for spreadsheets, J-S-O-N for structured data, or plain Matrix text. Each diagonal entry shows how many notes carry that tag, and if your workspace has more than two hundred unique tags, the plugin retains the top two hundred most-used tags and displays a notice before downloading your timestamped file.

<long pause>

[confident] Our third feature is Clickable Links for Groups, also in the app options menu. With one click, it creates or updates a persistent note called Group Clickable Links, tagged under minus reports slash minus tagger pro, and opens it for you. Inside, you get organized clickable links for Amplenote's built-in search groups, including Grouped folders like Archived, Vault, and Deleted notes, Task Lists, Un-tagged notes, Shared notes, Creation date filters like Today and This week, and low-level sync queries.

<long pause>

[clear enunciate] Finally, let's look at Clickable Links for Tags. This command scans all notes in your workspace, collects every unique tag, and creates or updates a persistent note called Tag Clickable Links, also tagged under minus reports slash minus tagger pro. Even if a parent tag has no notes directly attached to it, the plugin synthesizes that parent path and sorts the entire indented list hierarchically so every parent link appears right above its child tags. Clicking any link takes you straight to that tag's notes in Amplenote.

<long pause>

[warmly] That covers everything in Tagger Pro version zero point zero point sixteen! You can install it from the Amplenote Plugin Marketplace, and the link to the GitHub repository and full documentation is in the description below. Thanks for watching!
```

---

## 3. Walkthrough Script (User-Focused & Fact-Based)

### **Introduction**
> **Speaker**: "Hello everyone! In this video, we are walking through the **Tagger Pro** plugin for Amplenote. If you rely on tags to organize your notes, Tagger Pro gives you a faster way to customize note titles with emojis, apply multiple tags or built-in presets, analyze how your tags co-occur across your workspace, and generate clickable index notes for groups and tags. You can grab it directly from the Amplenote Plugin Marketplace."

---

### **Section 1: Settings & Configuration**
> **Speaker**: "Let's start with the plugin settings. When you open Tagger Pro's settings menu, you'll see two fields:
> - `Group_Clickable_Links_UUID [Do not Edit!]`
> - `Tag_Clickable_Links_UUID [Do not Edit!]`
>
> **TL;DR**: You don't need to fill these in manually. The first time you run either Clickable Links command, Tagger Pro automatically creates the report note and saves its UUID here so future runs refresh and open that same note. If a report note is ever deleted, Tagger Pro automatically creates a new one and refreshes the setting."

---

### **Section 2: Note Customization (`insertText`)**
> **Speaker**: "First, let's look at **Note Customization**. Inside any note, type `{` or `/` and choose the Tagger Pro insert command to open the **Customize your note** dialog. It gives you five options:
> - **Multi-tag selector**: Pick up to 10 existing workspace tags to attach to the current note.
> - **Single-tag input**: Type any new or existing tag name to apply immediately.
> - **Emoji picker**: Leave it on `None` to keep the title unchanged, or select from 26 categorized emojis (Task Status, Note Type, Priority, Time Management, Work & Personal, and Miscellaneous).
> - **Position selector**: Place your selected emoji as a `Prefix` or `Suffix` around the note title.
> - **Predefined Options**: When the custom tag fields and emoji are left blank/`None`, choose `Predefined Sample 1: Completed` (`✅<title>📝` + `-reports/-tagger-pro/completed`, `-reports/-tagger-pro/reviewed`), `Predefined Sample 2: Ideas` (`💡<title>` + `-reports/-tagger-pro/ideabox`, `-reports/-tagger-pro/ideas`, `-reports/-tagger-pro/thinking`), or `Predefined Sample 3: Travel Goals` (`🎯<title>✈️` + `-reports/-tagger-pro/travel`, `-reports/-tagger-pro/goals`).
>
> **TL;DR**: Your manually selected or typed tags are always applied verbatim, while built-in preset tags stay neatly organized under `-reports/-tagger-pro/`. Cancelling the prompt leaves the note untouched."

---

### **Section 3: Correlation Count Matrix for Tags (`appOption`)**
> **Speaker**: "Next is **Correlation Count Matrix for Tags** in the app options menu. This lets you inspect how your tags overlap across your notes.
>
> **TL;DR Options**:
> - **Include / Exclude filters**: Pick up to 10 tags to include, or up to 10 tags to exclude (leave both blank to scan all notes; selecting both shows an alert asking you to choose one). Multiple excludes drop notes matching any excluded tag or its subtags.
> - **Export formats**: Download a **Document Report** (`.txt`), **Trend Report** (`.txt` ranked by highest pair count), **CSV Table** (`.csv`), **JSON** (`.json`), or raw **Matrix** (`.txt`).
> - **Scale & counts**: Each diagonal cell shows the total number of notes containing that tag. If a workspace has over 200 unique tags, Tagger Pro retains the 200 most-used tags and alerts you before downloading the timestamped file."

---

### **Section 4: Clickable Links for Groups (`appOption`)**
> **Speaker**: "Our third feature is **Clickable Links for Groups**. Running this command creates or updates a persistent `Group Clickable Links` note (tagged `-reports/-tagger-pro`) and navigates right to it.
>
> **TL;DR**: You get a categorized Markdown directory of one-click links to Amplenote's built-in search groups—Grouped folders (Archived, Vault, Deleted, Active plugins), Task Lists, Un-tagged notes, Shared notes, Creation-date filters (`Today`, `This week`), and Low-level sync queries."

---

### **Section 5: Clickable Links for Tags (`appOption`)**
> **Speaker**: "Finally, **Clickable Links for Tags** scans all notes in your workspace, collects every unique tag, and creates or updates the persistent `Tag Clickable Links` note (tagged `-reports/-tagger-pro`).
>
> **TL;DR**: Missing parent tag paths are automatically synthesized and sorted hierarchically so every parent link appears immediately above its child tags, giving you a clean indented index of clickable Amplenote tag links."

---

### **Conclusion**
> **Speaker**: "That covers everything in Tagger Pro v0.0.16! You can install it from the Amplenote Plugin Marketplace, and check out the GitHub repository and documentation linked in the description below. Thanks for watching!"

---

## 4. Maintainer / Codebase Walkthrough (Optional Separate Developer Video)

If recording a separate developer-focused video covering the internals:
- **Entry & Modular Architecture**: `tagger-pro.js` (14 lines) composes `insertText` and `appOption` from `lib/features/index.js`.
- **API Isolation**: `lib/api/amplenoteApi.js` isolates all `app.*` calls, resolves `noteUUID` safely, implements client-side AND-intersection exclude filtering with subtag matching (`startsWith(\`\${excluded}/\`)`), validates stored UUIDs with `app.findNote()`, and resolves canonical URLs via `app.getNoteURL()`.
- **Pure Utilities (`lib/utils/`)**:
  - `noteFormatters.js` normalizes both array and comma-separated string outputs from `type: "tags"` prompts and formats deterministic `YYYYMMDD`/`HHMMSS` timestamps.
  - `correlationMatrix.js` builds symmetric matrices with $O(1)$ `Map` lookups, caps at `DEFAULT_MAX_TAGS = 200`, and applies RFC-4180 CSV quoting with a `'` formula guard.
  - `tagLinkBuilder.js` synthesizes parent tags with a `Set`, sorts depth-first via `localeCompare(..., { numeric: true })`, and escapes `\`, `[`, and `]` in Markdown labels.
- **Browser Cleanup, Build & Tests**: `lib/downloadFile.js` defers `URL.revokeObjectURL()` in `finally` with `setTimeout(..., 0)`, `node esbuild.js 06` compiles to the IIFE at `build/tagger-pro.compiled.js`, and `test/` contains 11 Jest ESM suites (75/75 passing tests).
