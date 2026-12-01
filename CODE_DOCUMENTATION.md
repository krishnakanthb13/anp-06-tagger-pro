# Code Documentation - Tagger Pro Plugin

## Overview

Tagger Pro (`anp-06-tagger-pro`) is a modular ES module Amplenote plugin bundled via `esbuild` into a single IIFE (`build/tagger-pro.compiled.js`). All `app.*` interactions are isolated in `lib/api/amplenoteApi.js`, while pure business logic lives in `lib/utils/`.

## Entry Point (`tagger-pro.js`)

Exports the Amplenote plugin object:
- `insertText`: `customizeNote` (`lib/features/customizeNote.js`)
- `appOption`:
  - `"Correlation Count Matrix for Tags"`: `generateCorrelationReport` (`lib/features/correlationReport.js`)
  - `"Clickable Links for Groups"`: `openGroupLinksReport` (`lib/features/clickableLinks.js`)
  - `"Clickable Links for Tags"`: `openTagLinksReport` (`lib/features/clickableLinks.js`)

---

## Core Modules

### 1. API Wrapper (`lib/api/amplenoteApi.js`)
Centralizes all Amplenote runtime calls with `try/catch` error logging and UUID validation:
- **Context resolution**: `resolveNoteUUID(app, noteUUID)` checks the explicit argument first and falls back to `app?.context?.noteUUID`.
- **Tag filtering (`fetchNotesByTagFilters`)**:
  - Splits filters into include tags and negated exclude tags (`^tag`).
  - Include tags run in parallel via `Promise.all(app.filterNotes({ tag }))` (OR union).
  - Exclude tags are applied client-side as an AND intersection across candidate notes, matching exact tags and subtag prefixes (`work` excludes `work/project`).
- **Persistent report notes (`getOrCreateReportNote`)**: Reads `app.settings?.[settingKey]`, validates existence via `app.findNote({ uuid })`, and transparently recreates deleted notes + refreshes the setting.
- **URL resolution (`writeAndNavigateToNote`)**: Writes Markdown via `app.replaceNoteContent` and navigates using `app.getNoteURL({ uuid })` when available, falling back to `https://www.amplenote.com/notes/${noteUUID}`.

### 2. Constants (`lib/constants/`)
- **`reportConfig.js`**: Defines `REPORT_TAG` (`"-reports/-tagger-pro"`), `AMPLENOTE_SEARCH_HELP_URL`, `CORRELATION_FORMAT_OPTIONS`, `GROUP_REPORT_NOTE`, `TAG_REPORT_NOTE`, `GROUP_LINKS_MARKDOWN`, and `TAG_LINKS_FOOTER`.
- **`taggerOptions.js`**: Defines `CANCEL_MESSAGE`, `EMOJI_OPTIONS` (leading `None` + 26 categorized emojis), `POSITION_OPTIONS`, `PREDEFINED_OPTIONS` (leading `None` + 3 samples), and `PREDEFINED_PRESETS`. Imports `REPORT_TAG` so all preset tags (`completed`, `reviewed`, `ideabox`, `ideas`, `thinking`, `travel`, `goals`) live under `-reports/-tagger-pro/`.

### 3. Feature Handlers (`lib/features/`)
- **`customizeNote.js`**: Prompts for multi-tags, single tag, emoji, position, and predefined preset. Applies emoji title updates and user tags independently; only executes `PREDEFINED_PRESETS[predefined]` when `singleTag`, `multiTag`, and `emoji` are all empty (`position` alone does not block presets). Consistently returns `null`.
- **`correlationReport.js`**: Prompts for include tags, exclude tags (mutually exclusive), and export format. Computes the matrix, alerts the user if `truncated` is true, formats the export, and triggers `downloadFile()`.
- **`clickableLinks.js`**: `openGroupLinksReport` writes static group query links; `openTagLinksReport` fetches all notes, builds the hierarchical tag tree, and opens the report note.

### 4. Pure Utilities (`lib/utils/`)
- **`noteFormatters.js`**:
  - `formatNoteNameWithEmoji` / `formatPredefinedNoteName`: Null-safe title formatting (`prefix ?? ""`, `suffix ?? ""`).
  - `parseTagsList`: Normalizes both arrays (returned by `type: "tags"` prompts) and comma-separated strings into trimmed non-empty tag arrays.
  - `getCurrentDateTime`: Deterministic `YYYYMMDD` and `HHMMSS` formatter using `padStart(2, "0")`.
- **`correlationMatrix.js`**:
  - `buildCorrelationMatrix(notes, maxTags = DEFAULT_MAX_TAGS)`: Deduplicates tags per note, builds an $O(1)$ `Map` index, increments `matrix[i][i]` for every note containing tag `i` and symmetric off-diagonals for pairs, and caps dimensions at `DEFAULT_MAX_TAGS` (`200`) by retaining the highest-frequency tags (`truncated: true` when capped).
  - `formatCorrelationExport`: Dispatches `csv`, `json`, `txt`, `report`, and `trend` exports; CSV headers/rows use `formatCsvTagCell()` for RFC-4180 quoting with a `'` formula-injection prefix.
- **`tagLinkBuilder.js`**: Uses a `Set` to synthesize missing intermediate parent paths, sorts all tags with `localeCompare(undefined, { numeric: true, sensitivity: "base" })` so parents precede children, URL-encodes query parameters with `encodeURIComponent`, and escapes `\`, `[`, and `]` in link labels.

### 5. Browser Download Helper (`lib/downloadFile.js`)
Creates a `Blob` object URL, triggers an anchor download, removes the element, and defers `URL.revokeObjectURL()` via `setTimeout(..., 0)` in `finally` (with synchronous fallback if `setTimeout` is unavailable).

---

## Build & Testing
- **Bundler**: `esbuild` via `node esbuild.js 06` (`npm run build -- 06`) → `build/tagger-pro.compiled.js` (IIFE output with no module syntax).
- **Tests**: Jest ESM (`$env:NODE_OPTIONS="--experimental-vm-modules"; npx jest "anp-06-tagger-pro/test"`) — 11 test suites, 75 passing tests.
