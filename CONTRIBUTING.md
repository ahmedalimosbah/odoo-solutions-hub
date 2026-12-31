# Contributing

## Submit a useful correction

1. Reproduce the issue in a disposable database and record the Odoo edition, server revision and installed module versions.
2. Include the technical module names, required settings, minimal steps and expected versus actual behavior.
3. Link the upstream PR or commit when available. Record the branch it targets.
4. Apply or evaluate the proposed fix in a test environment. Record the observed result and any upgrade or rollback requirements.
5. Submit a correction to the original guide so the original contribution remains credited.

Mark untested environments as unverified. A PR link alone does not establish a successful runtime test.

## Change the hub

Use Node.js 24 and run the commands in the README. Changes to curated guides should preserve their IDs and upstream links. Add or update evidence metadata and run the guide evidence checks. The manual cases in [docs/odoo-verification.md](docs/odoo-verification.md) describe how to record actual Odoo results.
