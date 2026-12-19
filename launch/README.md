# Odoo Solutions Hub
[Live site](https://odoohub.pages.dev) · [Private project](https://github.com/ahmedalimosbah/odoo-solutions-hub) · [Contributors](CONTRIBUTORS.md)

Document a fix with its exact Odoo build, edition, deployment, module and country. Record reproduction steps, expected behavior and rollback. Keep untested environments marked unknown.

## Local sample
From the repository root run `node --test launch/sample.test.mjs` with Node 20+. The synthetic example needs no account or database. This checks the sample contract only. The application entry point is worker.js and expects a DB binding. Confirm the baseline schema before running the full Worker with an isolated local database. Never attach a production binding.

## دليل المساهمة
وثّق الإصدار والنسخة وبيئة التشغيل والوحدة والدولة وخطوات إعادة المشكلة والحل والتراجع عنه. استخدم بيانات وهمية فقط. شغّل اختبار المثال من جذر المشروع بالأمر أعلاه. لا توصل بيئة التطوير بقاعدة الإنتاج.

[Proposed issues](ROADMAP.md) · [Contribution guide](../CONTRIBUTING.md)

Project code uses [AGPL-3.0-only](../LICENSE). See the [contribution guide](../CONTRIBUTING.md).

## Read-only local demo

Use Node.js 24 from the repository root. Run `node --test launch/*.test.mjs`, then `node launch/demo.mjs`. Open http://127.0.0.1:8787 in a fresh browser profile. Search for “Fixture approved”. The pending example stays hidden. The demo uses in-memory SQLite with a minimal DB adapter. Sign-in and submissions are disabled at the API. Use Ctrl+C to stop. No installation, credentials or Cloudflare binding required.

## تجربة محلية للقراءة فقط

استخدم Node.js 24 وشغّل الأمرين أعلاه من جذر المشروع. افتح الرابط المحلي في ملف متصفح جديد وابحث عن «Fixture approved». يبقى المثال المعلّق مخفيًا. تعمل قاعدة SQLite في الذاكرة فقط، ولا تحتاج إلى حساب أو اتصال بقاعدة الإنتاج. تسجيل الدخول وإرسال المشاركات معطّلان. للإيقاف اضغط Ctrl+C.
