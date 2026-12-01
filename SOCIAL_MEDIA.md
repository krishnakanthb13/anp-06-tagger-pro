# Social Media Release Drafts

## Title
Released: Tagger Pro v0.0.16 for Amplenote

## LinkedIn
Just shipped Tagger Pro v0.0.16 for Amplenote!

A clean, quality-of-life update focused on keeping your Amplenote tag sidebar organized. Previously, Tagger Pro's built-in predefined presets (Completed, Ideas, and Travel Goals) created top-level tags like completed, ideabox, or travel alongside your own personal tags, while generated report notes lived under -reports/-tagger-pro.

In v0.0.16, all built-in preset tags are now unified under the -reports/-tagger-pro/ master tag hierarchy:
- Predefined Sample 1 (Completed): -reports/-tagger-pro/completed and -reports/-tagger-pro/reviewed
- Predefined Sample 2 (Ideas): -reports/-tagger-pro/ideabox, -reports/-tagger-pro/ideas, and -reports/-tagger-pro/thinking
- Predefined Sample 3 (Travel Goals): -reports/-tagger-pro/travel and -reports/-tagger-pro/goals

Meanwhile, any existing tags you pick or new tags you type manually during note customization still apply exactly as entered—no unexpected prefixing on your custom taxonomy.

Single source of truth in code, updated documentation, rebuilt IIFE bundle, and 75/75 Jest unit and regression tests passing.

Install directly in Amplenote:
https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT

Watch the walkthrough video:
https://youtu.be/WVe_-L4dWf0

Check out the source code on GitHub:
https://github.com/krishnakanthb13/anp-06-tagger-pro

#OpenSource #Dev #Update #Amplenote #Productivity #JavaScript #PKM

---

## Twitter/X
Tagger Pro v0.0.16 for @amplenote is live! 🚀 Predefined presets now nest under -reports/-tagger-pro/.
Install: https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT
Video: https://youtu.be/WVe_-L4dWf0
Repo: https://github.com/krishnakanthb13/anp-06-tagger-pro #OpenSource

---

## Bluesky
Tagger Pro v0.0.16 for Amplenote 🚀 Presets now nest under -reports/-tagger-pro/; custom tags stay untouched.
Install: https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT
Video: https://youtu.be/WVe_-L4dWf0
Code: https://github.com/krishnakanthb13/anp-06-tagger-pro #PKM

---

## Mastodon
Tagger Pro v0.0.16 for Amplenote is out! 🚀

All built-in note customization presets (Completed, Ideas, Travel Goals) now nest under the -reports/-tagger-pro/ master tag alongside Tagger Pro's report notes—keeping your tag tree clean while leaving custom tags untouched.

Install: https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT
Video: https://youtu.be/WVe_-L4dWf0
Repo: https://github.com/krishnakanthb13/anp-06-tagger-pro

75/75 tests passing | GPL-3.0 #OpenSource #Amplenote #PKM

---

## Reddit
**Suggested Subreddits:** `r/Amplenote`, `r/NoteTaking`, `r/PKM`, `r/Productivity`, `r/javascript`, `r/SideProject`  
**Suggested Title:** `[Update] Tagger Pro v0.0.16 for Amplenote — Unified -reports/-tagger-pro/ hierarchy for built-in presets`

Hey everyone!

Quick follow-up release (**v0.0.16**) for **Tagger Pro** (`anp-06-tagger-pro`) focused on tag organization hygiene.

### What changed in v0.0.16
- **Unified master tag namespace for presets:** Built-in note customization presets now apply tags under `-reports/-tagger-pro/` (`-reports/-tagger-pro/completed`, `-reports/-tagger-pro/ideabox`, `-reports/-tagger-pro/travel`, etc.), matching the `-reports/-tagger-pro` tag used for the generated `Group Clickable Links` and `Tag Clickable Links` notes.
- **Custom tags stay untouched:** Any tags you select from the multi-tag picker or type manually into the single-tag field continue to apply verbatim without being rewritten.
- **Single source of truth & verified tests:** Preset definitions import `REPORT_TAG` directly from `reportConfig.js`, docs and bundle (`build/tagger-pro.compiled.js`) are updated, and all 11 suites / 75 Jest tests pass.

- **One-click Install:** https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT
- **Video Walkthrough:** https://youtu.be/WVe_-L4dWf0
- **Repo & Source:** https://github.com/krishnakanthb13/anp-06-tagger-pro

---

## Title
Released: Tagger Pro v0.0.9 for Amplenote

## LinkedIn
Just released Tagger Pro v0.0.9 for Amplenote!

If you manage hundreds of notes and nested tags in Amplenote, organizing them consistently and spotting patterns across tags can get tedious fast. Tagger Pro brings note tagging, title customization, tag co-occurrence analytics, and clickable workspace indexes together in one open-source plugin.

What is included in v0.0.9:
- Quick Note Customization: Add up to 10 existing tags or create new tags on the fly, prefix or suffix titles from 26 categorized emojis, or apply one-click predefined presets.
- Tag Correlation Count Matrix: Analyze how your tags co-occur across your workspace and export to Document Report, Trend Report, CSV Table, JSON, or Matrix formats—now capped safely at the top 200 tags for large workspaces.
- Clickable Group & Tag Indexes: Generate persistent notes with clickable links to Amplenote built-in search groups and hierarchically sorted tag trees (including synthesized parent paths).

Under the hood, this release introduces a clean modular ES module architecture, fixes array-vs-string tag prompt parsing, switches exclude filters to true AND-intersection with subtag matching, recovers automatically from deleted report notes, and locks everything in with 75 passing Jest unit and regression tests.

Check out the repository and installation guide:
https://github.com/krishnakanthb13/anp-06-tagger-pro

#OpenSource #Dev #Update #Amplenote #Productivity #JavaScript #PKM

---

## Twitter/X
Tagger Pro v0.0.9 for Amplenote is out! 🚀 Emoji & tag presets, tag correlation matrices (CSV/JSON/trend), and clickable group/tag indexes—modularized with 75 passing tests. Check it out: https://github.com/krishnakanthb13/anp-06-tagger-pro #OpenSource #Amplenote

---

## Bluesky
Released Tagger Pro v0.0.9 for Amplenote 🚀 Customize note titles with emojis/presets, export tag co-occurrence matrices (Report/Trend/CSV/JSON), and generate clickable group & tag link notes. 75 tests passing, GPL-3.0 licensed: https://github.com/krishnakanthb13/anp-06-tagger-pro #OpenSource #PKM

---

## Mastodon
Released Tagger Pro v0.0.9 for Amplenote! 🚀

- Note title emoji customization + multi/single/preset tagging
- Tag correlation count matrix (Report, Trend, RFC-4180 CSV, JSON, Matrix) with top-200 tag capping
- Persistent Clickable Links notes for built-in groups & hierarchical tag trees
- Modular ESM codebase, 75/75 Jest tests passing, GPL-3.0

https://github.com/krishnakanthb13/anp-06-tagger-pro

#OpenSource #Amplenote #PKM #JavaScript

---

## Reddit
**Suggested Subreddits:** `r/Amplenote`, `r/NoteTaking`, `r/PKM`, `r/Productivity`, `r/javascript`, `r/SideProject`  
**Suggested Title:** `[Release] Tagger Pro v0.0.9 for Amplenote — Emoji/tag presets, tag co-occurrence matrices, and clickable tag/group indexes (Open Source)`

Hey everyone!

I just finished preparing the **v0.0.9** open-source release of **Tagger Pro** (`anp-06-tagger-pro`), an Amplenote plugin focused on faster note tagging and workspace-wide tag analytics.

### What it does
1. **Note Customization (`insertText`)**: Trigger `{` / `/` inside any note to attach up to 10 existing tags, type a new tag on the spot, add a prefix/suffix from 26 categorized emojis, or apply one of 3 customizable presets.
2. **Correlation Count Matrix for Tags (`appOption`)**: Builds a symmetric co-occurrence matrix across your notes (with optional include/exclude tag filters) and downloads it as a human-readable **Tag Match Report**, ranked **Trend Report**, **CSV Table**, **JSON**, or raw **Matrix**.
3. **Clickable Links for Groups & Tags (`appOption`)**: Generates two persistent index notes (`Group Clickable Links` and `Tag Clickable Links`) with one-click Amplenote search links for built-in filters (Archived, Vault, Task Lists, Untagged, Shared, etc.) and your full hierarchical tag tree.

### Technical highlights from refactoring & hardening
While modularizing the original single-file script into ES modules (`esbuild` -> IIFE bundle) and writing a 75-test Jest ESM suite, a few interesting edge cases turned up and got fixed:
- **Prompt input shape normalization:** `type: "tags"` prompts can resolve to either an array or a comma-separated string depending on context—`parseTagsList` now handles both without silently dropping tags.
- **Exclude filter semantics:** Running separate `filterNotes({ tag: "^a" })` and `filterNotes({ tag: "^b" })` calls and unioning them actually returns notes missing *either* tag rather than *both*. Excluded tags are now applied as a client-side AND intersection that also honors parent/subtag prefixes (`work` excludes `work/project`).
- **Large-workspace safety & clean exports:** The correlation matrix uses `Map`-based $O(1)$ lookups, caps dimensions at the top 200 most-used tags with a user warning, quotes CSV cells per RFC-4180 while keeping a `'` formula-injection guard, and defers `URL.revokeObjectURL` cleanup so downloads always start reliably.
- **Hierarchical tag synthesis:** `Clickable Links for Tags` merges missing intermediate parent tags with real tags and sorts via `localeCompare(..., { numeric: true })` so parent links always sit directly above their children.

Source, compiled bundle (`build/tagger-pro.compiled.js`), and installation steps are here (GPL-3.0):  
https://github.com/krishnakanthb13/anp-06-tagger-pro

Would love feedback from fellow Amplenote users or plugin builders!
