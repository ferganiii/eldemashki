# eldemashki-api (Cloudflare Worker + KV)

باك إند صغير بيشتغل على الخطة المجانية: قراءة المنيو والإعدادات للزوار، دخول الأدمن،
حفظ التعديلات، واستقبال الطلبات. نفس الملف يشتغل لأي مطعم تاني (رشّة ملح) بتغيير
اسم الـ KV وقيمة ALLOWED_ORIGIN بس.

## المتغيرات والربط
- Binding: `ED_DATA` → KV namespace
- Secrets: `SESSION_SECRET` (عشوائي)، `ADMIN_PASS_HASH` (sha256 hex لكلمة سر الأدمن)
- Vars: `ADMIN_USER` (admin)، `ALLOWED_ORIGIN` (https://ferganiii.github.io)

## المسارات
- GET  /api/bootstrap  → {settings, menu, version} (كاش 20 ثانية)
- POST /api/login      → {user, hash} → {token} (صالح 12 ساعة)
- GET  /api/orders     → قائمة الطلبات (توكن)
- POST /api/orders     → طلب جديد من زائر (عام)
- PATCH /api/orders/:id → تغيير حالة الطلب (توكن)
- PUT  /api/settings   → حفظ الإعدادات (توكن)
- PUT  /api/menu       → حفظ المنيو (توكن)
- POST /api/upload     → رفع صورة (data URL) → {url}
- GET  /api/img/:key   → صورة محفوظة في KV
