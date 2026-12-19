# Proposed issues

Each row is an acceptance test for a separate issue. Check existing behavior before opening.

Area | Acceptance criteria | Label
---|---|---
Localization | Test l10n_id and l10n_id_efaktur as Indonesia, preserve manual country overrides and leave unknown prefixes unset. | good first issue
Arabic RTL | Verify Arabic labels align right while tracebacks and module identifiers stay LTR. Include a mixed-language screenshot. | good first issue
French | Translate empty results, search and confirmation prompts. Check accented searches and English fallback. | good first issue
Mobile | Test 320px and 390px widths. Keep filters reachable and horizontal scrolling inside code blocks. | good first issue
Version | Parse explicit 19.0 version markers in synthetic traces. Ignore unrelated numeric IDs and ask for confirmation on conflict. | enhancement
Verification | Count independent confirmations once per contributor and build. Test withdrawal and repeat votes. | enhancement
Search | Rank exact errors ahead of partial matches. Test punctuation, Arabic queries and empty input. | enhancement
Patch summaries | Link each guide to its upstream change and affected branch. Distinguish merged changes from tested builds. | documentation
Browser extension | Prototype a user-triggered lookup with editable preview. Send no page contents or session data automatically. | enhancement
Odoo integration | Design an opt-in search action using a synthetic case. Verify it works without exporting database or partner identifiers. | enhancement
Read API | Specify pagination and an allowlist of public fields. Test that unpublished cases and private identifiers never appear. | enhancement
Compatibility | Display tested, failed and unknown results by version, edition and localization. Never infer compatibility from another release. | enhancement