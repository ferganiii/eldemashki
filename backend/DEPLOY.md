# نشر الباك إند (Cloudflare Worker + KV) — خطة مجانية

الكود في `worker.js` ومربوط على KV namespace اسمها `eldemashki-data`.
اللوحة والموقع بيقروا ويكتبوا من نفس الـ Worker.

## مرة واحدة

```bash
cd backend
npm i wrangler
npx wrangler login                       # أو CLOUDFLARE_API_TOKEN
npx wrangler kv namespace create eldemashki-data   # لو لسه مفيش
# حطّ الـ id اللي بيرجع في wrangler.toml تحت [[kv_namespaces]]
npx wrangler secret put SESSION_SECRET    # نص عشوائي طويل
npx wrangler secret put ADMIN_PASS_HASH   # sha256 لكلمة سر الأدمن (hex)
npx wrangler deploy
```

## كل تعديل بعد كده

```bash
cd backend && npx wrangler deploy
```

## لمطعم تاني (رشّة ملح)

1. انسخ مجلد `backend` كامل.
2. غيّر `name` في `wrangler.toml` واعمل KV namespace جديد وحطّ الـ id.
3. غيّر `ALLOWED_ORIGIN` لدومين الموقع الجديد.
4. في `assets/js/store.js` غيّر `API_BASE` لدومين الـ Worker الجديد.
5. `npx wrangler deploy`.

## الرجوع لورا

- `npx wrangler delete` يشيل الـ Worker، والموقع بيرجع يشتغل من نسخة المتصفح
  (المنيو الأصلي في `menu-data.js`) — بس التعديلات والطلبات الجديدة مش هتتحفظ.
- مسح الـ KV namespace بيمسح المنيو والطلبات المحفوظة على السيرفر.

## ملاحظات

- الـ Worker مابيخزّنش كلمة السر نفسها، بيخزّن sha256 بتاعها في secret.
- الطلبات بتتخزن في KV: `order:<id>` + `orders:index`. آخر ٥٠٠ طلب.
- صور الأصناف المرفوعة بتتخزن base64 في KV وتتقدم من `/api/img/<key>`.
- مفيش أي مفتاح أو توكن في الريبو.
