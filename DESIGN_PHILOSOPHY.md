# Design Philosophy - Tagger Pro Plugin

## Goal

Make Amplenote note organization effortless by combining rapid title/tag customization, workspace-wide tag analytics, and one-click search navigation in a single modular, dependable plugin.

## Core Ideologies

### 1. Keep Plugin-Owned Tags Under One Master Namespace
Built-in predefined presets and generated report notes all live under `-reports/-tagger-pro/` (`REPORT_TAG`).
- **Why?** Users should be able to experiment with presets (`completed`, `ideabox`, `travel`, etc.) and report notes without cluttering their personal top-level tag sidebar, while user-selected or manually typed tags remain untouched in the user's own taxonomy.

### 2. Match Amplenote's Real Runtime & Tag Semantics
- **Prompt Flexibility**: Amplenote `type: "tags"` inputs can resolve to either an array or a comma-separated string, so `parseTagsList()` normalizes both instead of assuming a single shape.
- **True Exclusion Semantics**: Excluding multiple tags (`^a, ^b`) must mean "notes containing neither `a` nor `b` (including subtags like `a/sub`)" — not a union of separate negated queries.
- **Self-Healing Persistent Notes**: Stored setting UUIDs can go stale if a user deletes a report note; validating with `findNote` before writing ensures reports automatically recover instead of failing silently.

### 3. Safe Defaults & Non-Destructive Interactions
Dropdown menus (`EMOJI_OPTIONS` and `PREDEFINED_OPTIONS`) lead with an explicit `None` (`""`) option, and `position`-only selections do not suppress presets. Nothing modifies a note title or adds tags unless the user explicitly chooses an action.

### 4. Scale Gracefully & Fail Safely
- **Bounded Complexity**: `buildCorrelationMatrix()` uses $O(1)$ `Map` lookups and caps large workspaces at the top 200 most-used tags (`DEFAULT_MAX_TAGS = 200`) with a clear user alert, preventing browser memory spikes in $O(n^2)$ matrix generation.
- **Export & Markdown Hygiene**: CSV cells apply RFC-4180 quoting with a leading `'` formula guard, Markdown tag labels escape brackets/backslashes, and Blob object URL revocation is deferred so downloads never race the browser.

### 5. Strict Isolation & Testability
All `app.*` side effects are confined to `lib/api/amplenoteApi.js`, keeping `lib/utils/` 100% pure and fast to unit test across all 11 Jest suites (75 tests).
