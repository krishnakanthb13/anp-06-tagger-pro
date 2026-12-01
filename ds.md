# Audit — anp-06-tagger-pro

**Date:** 2026-12-01
**Status:** All findings implemented and verified. Test suite: 11 suites / 75 tests passing.
**Scope:** `tagger-pro.js`, `lib/**/*.js`, `build/tagger-pro.compiled.js`, `test/**/*.js`

---

## High severity

### 1. `parseTagsList` silently drops `type: "tags"` prompt results — ✅ FIXED
**File:** `lib/utils/noteFormatters.js`

A `type: "tags"` prompt may resolve to either an array or a comma-separated string. The old guard
(`typeof tagString !== "string"`) discarded array results, silently dropping every selected tag in
`customizeNote` and collapsing include/exclude filters to `[]` in `correlationReport` (which then
analyzed *all* notes).

**Fix:** `parseTagsList` now accepts arrays (mapping each entry through `String().trim()`) and
strings. Tests added for array input and mixed junk/empty entries.

---

### 2. Multiple exclude tags produced a union instead of an intersection — ✅ FIXED
**File:** `lib/api/amplenoteApi.js`

`fetchNotesByTagFilters` issued one `filterNotes` per filter and `.flat()`-unioned them. For `^a,^b`
that returned notes lacking *either* tag (the opposite of exclude) and re-introduced the excluded
tags into the matrix.

**Fix:** Includes stay OR-combined. Excludes are now applied as an AND intersection on the returned
`note.tags` (candidate set = all notes when only excludes, or the include matches otherwise); a
parent exclusion also drops its subtags (`work` excludes `work/project`). Deterministic and matches
Amplenote parent-tag semantics. Tests cover exclude-only intersection, exclude-subtag matching, and
include∩exclude.

---

### 3. Matrix diagonal counted only "singleton" notes — ✅ FIXED
**File:** `lib/utils/correlationMatrix.js`

The diagonal was only incremented for single-tag notes, so `matrix[i][i]` meant "notes whose only
tag is i". It now counts every note containing the tag. Test updated and a dedicated multi-tag
diagonal test added.

---

## Medium

### 4. `select` inputs had no empty/"None" option — ✅ FIXED
**File:** `lib/constants/taggerOptions.js`

Added `{ label: "None", value: "" }` as the first entry of both `EMOJI_OPTIONS` and
`PREDEFINED_OPTIONS`, so a preselected first option no longer forces a title rewrite / blocks the
preset branch. Tests assert the `None` leader and that presets still map for non-empty values.

### 5. Preset + position-only was a silent no-op — ✅ FIXED
**File:** `lib/features/customizeNote.js`

Removed `position` from `hasCustomInputs` so position-only input no longer suppresses the preset.
Test added: position-only + preset applies the preset.

### 6. Tag-link list was not hierarchically ordered — ✅ FIXED
**File:** `lib/utils/tagLinkBuilder.js`

Real tags and synthesized parent paths are now merged into one set and sorted with
`localeCompare(..., { numeric: true })`, so a parent renders immediately above its children. Test
asserts exact ordering.

### 7. Stale stored UUID was never recovered — ✅ FIXED
**File:** `lib/api/amplenoteApi.js`

`getOrCreateReportNote` now validates the stored UUID via `findNote`; a deleted report note is
recreated and the setting refreshed. Also removed the misleading `await` on `app.settings`. Tests
cover the existing-note, stale/deleted, and create paths.

### 8. Hardcoded note URL instead of `getNoteURL` — ✅ FIXED
**File:** `lib/api/amplenoteApi.js`

`writeAndNavigateToNote` resolves the URL via `app.getNoteURL` when available, falling back to the
standard notes URL. Test covers both paths.

### 9. Whole-workspace matrix could blow up — ✅ FIXED
**File:** `lib/utils/correlationMatrix.js`, `lib/features/correlationReport.js`

Added `DEFAULT_MAX_TAGS = 200`; when the unique tag count exceeds the cap, the most-used tags are
retained and `truncated: true` is returned. `generateCorrelationReport` alerts the user when
truncated. Tests cover capping/ordering and the user-facing warning.

---

## Low / polish

- ✅ `downloadFile.js` — object-URL revocation deferred with `setTimeout(..., 0)` (fallback to sync
  revoke when unavailable) so browsers can start the download. Tests updated with fake timers.
- ✅ `getCurrentDateTime` — field renamed `YYMMDD` → `YYYYMMDD` across source, exports, filename
  builder, and tests.
- ✅ `customizeNote` — return type is now consistently `null` (completion, cancellation, error).
  JSDoc and tests updated.
- ✅ Stale bundle — `node esbuild.js 06` re-run; `build/tagger-pro.compiled.js` refreshed and
  verified to contain the new logic (`None`, `carriesExcludedTag`, `resolveNoteURL`, `truncated`,
  `YYYYMMDD`).
- Note: `generateTextReport` still lists each pair twice (a→b and b→a) by design.

---

## README
Updated to document the `None` options, position-only behavior, exclude AND-intersection semantics,
diagonal definition, the 200-tag cap + truncation notice, and hierarchical tag-link ordering.
