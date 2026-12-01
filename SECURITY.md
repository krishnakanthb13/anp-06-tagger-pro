# Security Audit — anp-06-tagger-pro (Post-Fix Re-verification)
**Date**: 2026-12-01
**Auditor**: Agent

## Summary
| Severity | Count |
|---|---|
| 🔴 Critical | 0 |
| 🟡 Warning | 0 |
| 🟢 Passed | 9 |

## Findings

### 🔴 Critical
- None found.

### 🟡 Warning
- None remaining.

### 🟢 Passed
- Resolved root workspace `npm audit` advisories (`npm audit fix` → `found 0 vulnerabilities`).
- Resolved CSV cell quoting & formula-injection safety in `lib/utils/correlationMatrix.js` (`formatCsvTagCell()` applies RFC-4180 quoting with `'` formula prefix).
- Resolved Markdown link label escaping in `lib/utils/tagLinkBuilder.js` (`escapeMarkdownLabel()` escapes `\`, `[`, and `]`).
- No hardcoded secrets, API keys, tokens, or credentials found in `tagger-pro.js`, `lib/**/*.js`, or `build/tagger-pro.compiled.js`.
- No sensitive credential variable names (`key`, `token`, `secret`, `password`, `api_key`, `auth`) found in plugin source files.
- No `eval()`, `new Function()`, `document.write()`, `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `dangerouslySetInnerHTML` usage anywhere in plugin source or bundle.
- Browser file downloads (`lib/downloadFile.js`) use a `Blob` object URL and revoke it cleanly in a `finally` block without injecting HTML or untrusted `href` schemes.
- URL query parameter in `lib/utils/tagLinkBuilder.js` is properly encoded with `encodeURIComponent()`.
- `anp-06-tagger-pro` has zero external runtime npm dependencies; shared root packages (`dayjs`, `isomorphic-fetch`, `esbuild`, `dotenv`) are not bundled into the plugin output.

---

# Security Audit — anp-06-tagger-pro (Initial)
**Date**: 2026-12-01
**Auditor**: Agent

## Summary
| Severity | Count |
|---|---|
| 🔴 Critical | 0 |
| 🟡 Warning | 3 |
| 🟢 Passed | 6 |

## Findings

### 🔴 Critical
- None found.

### 🟡 Warning
- **Root workspace `npm audit` advisories (tooling/devDependencies)**: `npm audit` at the repo root reports 6 transitive advisories (1 critical: `cross-spawn` `7.0.0 - 7.0.6`; 3 high: `brace-expansion` `<=1.1.20`, `browserslist` `<=4.28.6`, `js-yaml` `3.0.0 - 3.15.1 || 4.0.0 - 4.3.1`; 2 moderate: `@humanfs/node` `<0.16.8`, `baseline-browser-mapping` `>=2.0.0 <2.11.0`). Because `anp-06-tagger-pro` imports zero npm packages at runtime, none of these are bundled into `build/tagger-pro.compiled.js`, but updating root dev/build dependencies via `npm audit fix` is recommended.
- **Unquoted CSV cell formatting**: In `lib/utils/correlationMatrix.js` (`formatCorrelationExport`, lines 113–117), CSV output prefixes tag names with `'` without RFC-4180 quoting/escaping for tags containing `,`, `"`, or newlines.
- **Unescaped Markdown link label characters**: In `lib/utils/tagLinkBuilder.js` (`formatTagToMarkdownLink`, line 13), `tag` is URL-encoded in the query string (`encodeURIComponent`) but placed verbatim inside `[${tag}]`; tags containing `[` or `]` could alter Markdown link rendering.

### 🟢 Passed
- No hardcoded secrets, API keys, tokens, or credentials found in `tagger-pro.js`, `lib/**/*.js`, or `build/tagger-pro.compiled.js`.
- No sensitive credential variable names (`key`, `token`, `secret`, `password`, `api_key`, `auth`) found in plugin source files.
- No `eval()`, `new Function()`, `document.write()`, `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `dangerouslySetInnerHTML` usage anywhere in plugin source or bundle.
- Browser file downloads (`lib/downloadFile.js`) use a `Blob` object URL and revoke it cleanly in a `finally` block without injecting HTML or untrusted `href` schemes.
- URL query parameter in `lib/utils/tagLinkBuilder.js` is properly encoded with `encodeURIComponent()`.
- `anp-06-tagger-pro` has zero external runtime npm dependencies; shared root packages (`dayjs`, `isomorphic-fetch`, `esbuild`, `dotenv`) are not bundled into the plugin output.
