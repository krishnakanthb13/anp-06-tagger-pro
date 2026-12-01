# Release Notes: Tagger Pro Plugin

## v0.0.16 (2026-12-01)

**Unified Preset Tag Hierarchy Under `-reports/-tagger-pro/`**

This update organizes all built-in note customization preset tags under the same master `-reports/-tagger-pro/` tag namespace used by Tagger Pro's persistent report notes, keeping workspace tags tidy while leaving user-selected and manually typed tags untouched.

### ⚡ Improvements
- **Unified Master Tag Namespace**: Imported `REPORT_TAG` (`-reports/-tagger-pro`) into `lib/constants/taggerOptions.js` and prefixed all `PREDEFINED_PRESETS` tags (`completed`, `reviewed`, `ideabox`, `ideas`, `thinking`, `travel`, `goals`) with `-reports/-tagger-pro/` (e.g., `-reports/-tagger-pro/completed`). User-selected `multiTag` and typed `singleTag` inputs remain unchanged.

### 📚 Documentation
- **README Sync**: Updated the Predefined Options usage guide in [README.md](README.md) to reflect the `-reports/-tagger-pro/*` preset tag paths, one-click install link (`https://www.amplenote.com/plugins/3hx3QLHQMRMoxiUaRVLW9FwT`), and YouTube walkthrough (`https://youtu.be/WVe_-L4dWf0`).

### 🏗️ Infrastructure & Maintenance
- **Test & Bundle Verification**: Added `REPORT_TAG/` prefix assertions in `test/lib/constants/taggerOptions.test.js` and `test/lib/features/customizeNote.test.js`, verified 11/11 suites (75/75 tests) pass, and rebuilt [build/tagger-pro.compiled.js](build/tagger-pro.compiled.js).

---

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
