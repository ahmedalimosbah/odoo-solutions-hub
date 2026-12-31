# Odoo verification cases

These are proposed manual test procedures derived from the linked upstream PRs. None has been run by OdooHub. Use an isolated database and record the result for each exact build. Do not send real invoices or submit live EDI documents.

## Result record

Copy this record for each run.

- Case and upstream PR
- Date and tester
- Odoo server revision and version
- Edition and deployment type
- Installed module versions
- Relevant settings and localization
- Baseline outcome
- Patched revision and outcome
- Evidence location and limitations

## Sales · separate invoices by fiscal position

[Upstream PR #233269](https://github.com/odoo/odoo/pull/233269) targets 19.0.

1. Install Sales and Accounting. Configure two fiscal positions and create two otherwise compatible sales orders with different fiscal positions.
2. Confirm the orders, select both in the sales order list and choose Create Invoices.
3. On the affected build, check whether the orders are grouped into one invoice.
4. Repeat on a build containing the upstream change. Confirm separate draft invoices with the intended fiscal positions and taxes.

## Manufacturing · new work order completion

[Upstream PR #184236](https://github.com/odoo/odoo/pull/184236) targets 18.0.

1. Install Manufacturing and enable Work Orders.
2. Create a manufacturing order, add a work order line and use its action menu to select Done before saving.
3. Record whether an IndexError occurs.
4. Repeat on a build containing the upstream change. Confirm completion and save the order.

## Saudi EDI · prepaid tax rounding

[Upstream PR #264797](https://github.com/odoo/odoo/pull/264797) targets 19.0.

1. In a Saudi test company install Sales, Accounting and `l10n_sa_edi`. Enable global tax rounding.
2. Create a sales order with eight lines priced at 29.70 and taxed at 15%. Create and confirm a 100% down payment.
3. Deliver the order and create the final invoice with down payment lines. Inspect the prepaid tax amount in the generated test document or via `_l10n_sa_get_prepaid_amount()`.
4. Compare the affected build with a build containing the change. The upstream report describes 35.67 before the fix and 35.64 after it.
5. Record the exact configuration and observed amounts. Do not submit to a live EDI service.
