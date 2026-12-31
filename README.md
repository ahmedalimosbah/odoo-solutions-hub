# Odoo Solutions Hub

A community knowledge base for Odoo troubleshooting. Browse fixes by module, version and edition, inspect upstream references, and record independent verification results.

## Application layout

- [worker.js](worker.js) serves the community application and API on Cloudflare Workers with a D1 database.
- [index.html](index.html) is a standalone browser-local prototype. Open it directly for a sample experience. Its data does not synchronize with the community application.
- [tests/compatibility.mjs](tests/compatibility.mjs) exercises the Worker using an in-memory SQLite adapter.
- [docs/advanced-diagnostics.md](docs/advanced-diagnostics.md) explains diagnostic fields and corrections.
- [docs/odoo-verification.md](docs/odoo-verification.md) contains manual Odoo verification cases and a results template.

## Run the checks

Use Node.js 24, matching the GitHub Actions workflow and .nvmrc.

```sh
node --check worker.js
node tests/compatibility.mjs
node tests/guide-evidence.mjs
```

These checks cover the application and guide metadata. They do not run an Odoo server or prove that a fix works in a particular installation.

## Run the community application locally

Install Node.js 24 and use Cloudflare Wrangler. Create a local Wrangler configuration named `wrangler.jsonc` with the following settings. Replace the database ID with the ID of your D1 database. Keep deployment-specific settings out of commits.

```jsonc
{
  "name": "odoo-solutions-hub",
  "main": "worker.js",
  "compatibility_date": "2026-12-01",
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "odoo-hub-local",
      "database_id": "REPLACE_WITH_D1_DATABASE_ID"
    }
  ]
}
```

For a new local database, initialize the base tables and start the Worker.

```sh
npx wrangler d1 execute odoo-hub-local --local --file=./schema.sql
npx wrangler dev
```

The Worker initializes its additional tables when needed. Back up an existing database before making changes. Do not run the bootstrap schema against an existing database.

For deployment, configure the D1 binding named `DB` in Cloudflare, initialize a new database once, and deploy `worker.js` through the Worker dashboard or Wrangler. Keep a previous deployment available for rollback.

## Odoo compatibility and evidence

The hub accepts reports for Odoo 15–20, with Community and Enterprise editions. Available upstream references do not establish that every guide works on every edition or build. The curated guides identify the upstream PR and target branch. Runtime verification remains pending until a contributor tests a specific environment.

Use a disposable Odoo database. Record the server revision, installed module versions, edition, relevant configuration and observed result. Enterprise cases require an appropriately licensed environment.

## Contribute a correction

Open the relevant issue and submit a credited correction. Include the technical module name, reproduction steps, expected and actual behavior, exact build and verification result. Link the upstream PR or commit when available. Avoid customer data and private environment details. See [CONTRIBUTING.md](CONTRIBUTING.md) for the evidence checklist.
