# IjaraGo — Render uchun veb-platforma

IjaraGo — buyumlarni ijaraga berish va olish uchun responsive web app. Frontend Render Static Site'da, autentifikatsiya, PostgreSQL ma'lumotlar bazasi va rasm ombori Supabase'da ishlaydi.

## Deploy qilish
1. Papka ichidagi fayllarni GitHub repository'ga yuklang.
2. Supabase'da yangi loyiha oching.
3. `supabase_setup.sql` faylini SQL Editor'da to'liq ishga tushiring.
4. Supabase Project URL va anon/publishable key'ni oling.
5. `index.html` ichidagi `YOUR_SUPABASE_URL` va `YOUR_SUPABASE_ANON_KEY` qiymatlarini almashtiring. `service_role` key'ni hech qachon frontendga qo'ymang.
6. GitHub repository'ni Render'ga ulang: New + → Static Site. `render.yaml` avtomatik sozlaydi; Publish Directory `.`.
7. Supabase Authentication → URL Configuration'da Site URL va Redirect URLs'ga Render domenini qo'shing.
8. Birinchi admin akkauntini saytda ro'yxatdan o'tkazing, so'ng Supabase SQL Editor'da quyidagini bajaring:

```sql
update public.profiles set role='admin'
where id=(select id from auth.users where email='ADMIN_EMAIL');
```

9. Email tasdiqlashni yoqing. Production uchun SMTP provider sozlang; Supabase default email yuborish limiti sinov uchun.

## Ishlaydigan funksiyalar
- Email orqali ro'yxatdan o'tish, kirish va parolni tiklash.
- E'lonlarni ko'rish, qidirish, kategoriya/hudud bo'yicha filtrlash va narx bo'yicha saralash.
- Rasm yuklash, e'lon yaratish, tahrirlash va o'chirish.
- Ijara so'rovi yuborish; e'lon egasining qabul qilishi yoki rad etishi.
- Ijara so'rovi bilan bog'liq shaxsiy suhbat va xabarlar.
- Ijara yakunlangach baholash/sharh qoldirish.
- Shikoyat yuborish va admin moderatsiyasi.
- RLS siyosatlari orqali foydalanuvchi ma'lumotlari va amallarini cheklash.

## Muhim
- Bu **ommaviy foydalanishga deploy qilinadigan arxitektura**, 10 kishilik cheklov yo'q. Haqiqiy quvvat Supabase/Render tariflari, so'rovlar soni va trafikga bog'liq; cheksiz foydalanuvchi kafolati yo'q.
- Pul o'tkazmalari integratsiya qilinmagan. Ijara shartlari foydalanuvchilar o'rtasida kelishiladi.
- Telefon raqami e'lon kartasida oshkor qilinmaydi; aloqa uchun ilova ichidagi suhbatdan foydalaniladi.
- Supabase Storage rasmlarni saqlaydi; Render statik hosting faqat sayt fayllarini beradi.
- Admin roli faqat SQL orqali beriladi. Hech qachon service_role kalitini HTML/JavaScript ichiga qo'ymang.
- Ommaviy ishga tushirishdan oldin maxfiylik siyosati, foydalanish shartlari, spam/rate-limit himoyasi, backup, monitoring va email SMTP sozlamalarini tekshiring.
