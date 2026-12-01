# Social Media Release Drafts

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
