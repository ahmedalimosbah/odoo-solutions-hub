# Odoo Solutions Hub
[Live site](https://odoohub.pages.dev) · [Private project](https://github.com/ahmedalimosbah/odoo-solutions-hub) · [Contributors](CONTRIBUTORS.md)

Document a fix with its exact Odoo build, edition, deployment, module and country. Record reproduction steps, expected behavior and rollback. Keep untested environments marked unknown.

## Local sample
Use Node.js 24. From the repository root run `node --test launch/*.test.mjs`. No packages, credentials, external services or database files are required. The tests load worker.js, initialize the baseline schema in SQLite memory, and seed one accepted and one pending example. The small D1 adapter supports these read scenarios only. It does not simulate deployed bindings, login, writes or Cloudflare routing. Never use a production database for these tests.

## دليل المساهمة
وثّق الإصدار والنسخة وبيئة التشغيل والوحدة والدولة وخطوات إعادة المشكلة والحل والتراجع عنه. استخدم بيانات وهمية فقط. استخدم Node.js 24 وشغّل الأمر أعلاه من جذر المشروع. تنشئ الاختبارات قاعدة مؤقتة في الذاكرة فيها مثال منشور وآخر بانتظار المراجعة، وتتحقق من الصفحة وخريطة الموقع ونتائج القراءة دون الاتصال بالخادم. لا توصل بيئة التطوير بقاعدة الإنتاج.

[Proposed issues](ROADMAP.md) · [Contribution guide](../CONTRIBUTING.md)

Project code uses [AGPL-3.0-only](../LICENSE). See the [contribution guide](../CONTRIBUTING.md).