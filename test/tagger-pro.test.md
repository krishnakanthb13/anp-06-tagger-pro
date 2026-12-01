# Test Report — tagger-pro (anp-06-tagger-pro)

**Date:** 2026-12-01  
**Runner:** Jest (`NODE_OPTIONS="--experimental-vm-modules"`)  
**Duration:** 6.55 s

| Metric              | Result |
|:--------------------|:-------|
| Total test suites   | 11 ✅  |
| Total tests         | 75     |
| Passed              | 75 ✅  |
| Failed              | 0 ❌   |
| Skipped             | 0 ⚠️   |
| Confidence Score    | 10/10  |
| Regression Coverage | Yes    |

## Suite Breakdown

| Suite | Passed | Coverage Focus |
|---|---|---|
| `test/tagger-pro.test.js` | 4/4 | Entry export structure (`insertText`, `appOption`), prompt cancel delegation |
| `test/lib/api/amplenoteApi.test.js` | 16/16 | `app.*` wrappers, `noteUUID` validation, exclude AND-intersection + subtags, stale UUID recovery, `getNoteURL` fallback, error propagation |
| `test/lib/constants/taggerOptions.test.js` | 4/4 | `None` leader entries, emoji/position/predefined options, preset mapping integrity |
| `test/lib/constants/reportConfig.test.js` | 3/3 | Format radio options, report note metadata, shared search help URL |
| `test/lib/downloadFile.test.js` | 3/3 | DOM link download, missing-DOM guard, deferred `URL.revokeObjectURL` cleanup |
| `test/lib/features/customizeNote.test.js` | 8/8 | Emoji prefix/suffix, array/string multi-tags, single/predefined tagging, position-only preset, consistent `null` return, error handling |
| `test/lib/features/correlationReport.test.js` | 7/7 | Include/exclude client-side filtering, mutual-exclusion check, 200-tag cap warning, export dispatch, error handling |
| `test/lib/features/clickableLinks.test.js` | 4/4 | Persistent group & tag link note creation/reuse, navigation, error handling |
| `test/lib/utils/noteFormatters.test.js` | 10/10 | Emoji formatting, Preset 2 `undefined` suffix regression, array/string `parseTagsList`, deterministic `YYYYMMDD`/`HHMMSS` |
| `test/lib/utils/correlationMatrix.test.js` | 10/10 | Matrix symmetry, multi-tag diagonal counts, 200-tag cap + truncation flag, text/trend reports, CSV RFC-4180 quoting regression |
| `test/lib/utils/tagLinkBuilder.test.js` | 6/6 | Tag indentation, hierarchical parent-first sorting, URL encoding, `[`/`]`/`\` Markdown escaping regression |

## Regression Verification Notes
- **Array `type: "tags"` prompt inputs:** Verified `parseTagsList` and `customizeNote` handle both array and comma-separated string outputs.
- **Exclude AND-intersection & subtags:** Verified `fetchNotesByTagFilters` drops notes matching any excluded tag or subtag (`work` excludes `work/project`).
- **Multi-tag diagonal & 200-tag cap:** Verified `matrix[i][i]` counts all notes containing tag `i`, and large workspaces retain the top 200 tags with `truncated: true`.
- **Stale UUID recovery & `getNoteURL`:** Verified deleted report notes are recreated and settings refreshed, and `app.getNoteURL` is used when available.
- **Preset & `None` options:** Verified `None` (`""`) leads `EMOJI_OPTIONS` and `PREDEFINED_OPTIONS`, position-only input does not block presets, and Preset 2 omits `undefined`.
- **CSV & Markdown escaping:** Verified RFC-4180 CSV quoting with formula guard and `[`/`]`/`\` escaping in Markdown link labels.

Raw execution log: [tagger-pro.test.log](file:///c:/Users/ADMIN/OneDrive/Documents/GitHub/amplenote_stg_plugins/anp-06-tagger-pro/test/tagger-pro.test.log)
