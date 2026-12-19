# Odoo Solutions Hub
[Live site](https://odoohub.pages.dev) · [Private project](https://github.com/ahmedalimosbah/odoo-solutions-hub) · [Contributors](CONTRIBUTORS.md)

Document a fix with its exact Odoo build, edition, deployment, module and country. Record reproduction steps, expected behavior and rollback. Keep untested environments marked unknown.

## Local sample
From the repository root run `node --test launch/sample.test.mjs` with Node 20+. The synthetic example needs no account or database. This checks the sample contract only. The application entry point is worker.js and expects a DB binding. Confirm the baseline schema before running the full Worker with an isolated local database. Never attach a production binding.

## دليل المساهمة
وثّق الإصدار والنسخة وبيئة التشغيل والوحدة والدولة وخطوات إعادة المشكلة والحل والتراجع عنه. استخدم بيانات وهمية فقط. شغّل اختبار المثال من جذر المشروع بالأمر أعلاه. لا توصل بيئة التطوير بقاعدة الإنتاج.

[Proposed issues](ROADMAP.md) · [Contribution guide](../CONTRIBUTING.md)

Project code uses [AGPL-3.0-only](../LICENSE). See the [contribution guide](../CONTRIBUTING.md).