# Advanced issue diagnostics & localization intelligence

The reported issue's existing module field is the **symptom module**. The existing `affectedModule` field is the optional root-cause module; `triggerModule` identifies a localization trigger. Keep root-cause claims distinct from verified community test results.

Open the expandable advanced diagnostics in the issue or correction form. Record the exact public build/revision and installed module version, clean-database reproduction, module origin/customization/state, dependency chain (module or module:version:state, comma separated), company fiscal country, company/tax/tax group country, chart template, multi-company/cross-country context, EDI environment/specification and relevant library versions where applicable. Do not include private host names, customer data, certificate material or secrets.

Root-cause confirmation is contributor-reported; an officially patched claim requires a public GitHub PR/commit or Odoo Mergebot PR link. Fixed build, upgrade requirement and contributor credit are optional. Related issues are matched by an exact reported root-cause module across existing published questions and corrections; they are leads, not proof of a common defect.

The main issue module remains the symptom filter. Root-cause filter matches root modules reported on a published issue or its corrections; clean reproduction is a separate filter. New fields are included in search and independent verification context. Existing records with no clean reproduction metadata are treated as not tested, never as no.

Storage uses the existing D1 hub_case.info and hub_trial_context.context JSON fields. There is no destructive schema migration, no new product, no paid integration and no automatic rewriting of previous records. Existing guest moderation applies. To update a published report, submit a credited correction; admin moderation controls publication.

## Validation
Node.js 24: `node --check worker.js` and `node tests/compatibility.mjs`. The suite uses a disposable in-memory SQLite database to test new and legacy records, validation, corrections and independent verification context. Deploy the exact worker.js through the existing Worker dashboard; use the previous deployment version for rollback if necessary.
