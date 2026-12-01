# Release Notes: Tagger Pro Plugin

## v0.0.9 (2026-12-01)

**Open-Source Release, Bug Fixes & Modular Architecture**

This release packages Tagger Pro (`anp-06-tagger-pro`) for open-source distribution with a modular ES module codebase, comprehensive bug fixes across tagging and correlation analytics, hardened security, and full Jest test coverage.

### 🚀 New Features
- **Note Customization (`insertText`)**: Customize note titles with 26 categorized emojis (prefix or suffix), apply up to 10 existing tags or a new tag on the fly, or trigger one of 3 built-in predefined presets.
- **Correlation Count Matrix for Tags (`appOption`)**: Analyze tag co-occurrence across all notes or filtered subsets and export results as Document Report (`.txt`), Trend Report (`.txt`), CSV Table (`.csv`), JSON (`.json`), or raw Matrix (`.txt`).
- **Clickable Links for Groups & Tags (`appOption`)**: Maintain persistent index notes (`Group Clickable Links` and `Tag Clickable Links`, tagged `-reports/-tagger-pro`) with one-click Amplenote search links.

### ⚡ Improvements
- **Safe Default Selectors**: Added a `None` (`""`) option at the start of both `EMOJI_OPTIONS` and `PREDEFINED_OPTIONS` so unmodified prompts do not force unwanted title changes.
- **Workspace Scale Protection**: Added a `DEFAULT_MAX_TAGS = 200` cap to `buildCorrelationMatrix()`, retaining the 200 most-used tags and alerting the user when truncation occurs.
- **Hierarchical Tag Ordering**: Merged real tags and synthesized missing parent paths and sorted them depth-first with `localeCompare(..., { numeric: true })` so parent tags appear directly above their children.
- **Native Note URL Resolution**: Updated `writeAndNavigateToNote()` to use `app.getNoteURL()` when available, falling back to the standard Amplenote note URL.
- **Safer Browser Downloads & Timestamps**: Deferred `URL.revokeObjectURL()` cleanup via `setTimeout(..., 0)` so browsers reliably start file downloads, and renamed timestamp output keys to `YYYYMMDD` / `HHMMSS`.
- **Performance Optimizations**: Replaced $O(V)$ `indexOf()` and $O(N)$ `.includes()` scans with `Map` and `Set` $O(1)$ lookups in matrix building and tag-link generation.

### 🐛 Bug Fixes
- **Array Tag Prompt Handling**: Updated `parseTagsList()` to accept both arrays and comma-separated strings returned by Amplenote `type: "tags"` prompts instead of silently dropping selected tags.
- **Exclude Tag Semantics**: Changed `fetchNotesByTagFilters()` so multiple excluded tags (`^a, ^b`) apply as an AND intersection (including subtags like `work/project` when excluding `work`) rather than a union.
- **Matrix Diagonal Accuracy**: Counted every note containing tag `i` in `matrix[i][i]` rather than only single-tag notes.
- **Position-Only Presets & Title Guards**: Stopped `position`-only selections from suppressing predefined presets, prevented empty prompt submissions from overwriting titles, and fixed Preset 2 appending `"undefined"` when `suffix` was omitted.
- **Stale Report UUID Recovery**: Validated stored report note UUIDs via `app.findNote()` so deleted report notes are automatically recreated and settings refreshed.
- **Consistent Return Value & Escaping**: Standardized `customizeNote()` to consistently return `null`, added RFC-4180 CSV quoting with a `'` formula-injection guard, and escaped `\`, `[`, and `]` in Markdown tag-link labels.

### 📚 Documentation
- Added comprehensive [README.md](README.md) with installation steps, metadata/settings table, command usage, and architecture overview.
- Added [SECURITY.md](SECURITY.md) security audit report (0 critical, 0 remaining warnings) and GPL v3 [LICENSE](LICENSE).
- Added JSDoc annotations across all entry, API, feature, constant, and utility modules.

### 🏗️ Infrastructure & Maintenance
- Modularized the monolithic plugin into `lib/api/`, `lib/constants/`, `lib/features/`, `lib/utils/`, and `lib/downloadFile.js`, compiled into an IIFE bundle at `build/tagger-pro.compiled.js` via `esbuild`.
- Added an 11-suite, 75-test Jest ESM unit and regression test suite under `test/` (100% passing).
