# IjaraGo — Render va Supabase sozlash

## A. Supabase (backend)
1. https://supabase.com/dashboard → New project.
2. SQL Editor → New query → `supabase_setup.sql` ichidagi barcha SQL kodni Run qiling.
3. Project Settings → API bo'limidan Project URL va anon/publishable key oling.
4. `index.html` boshidagi `SUPABASE_URL` va `SUPABASE_ANON_KEY` qiymatlarini almashtiring. `service_role` yoki secret keyni ishlatmang.
5. Authentication → URL Configuration: Site URL va Redirect URLs qatoriga keyin Render bergan `https://...onrender.com` domenini qo'shing.
6. Authentication → Providers → Email yoqilgan bo'lsin. Ommaviy foydalanish uchun email tasdiqlashni yoqing va SMTP provider sozlang.
7. Birinchi admin foydalanuvchini saytda ro'yxatdan o'tkazing. SQL Editor'da `README.md` dagi admin UPDATE so'rovini o'z emailingiz bilan bajaring.

## B. GitHub
1. `IjaraGo_Render` papkasidagi fayllarni yangi GitHub repository'ga yuklang.
2. `index.html`, `render.yaml`, `supabase_setup.sql` va hujjatlar root papkada bo'lsin.

## C. Render
1. https://dashboard.render.com → New + → Static Site.
2. GitHub repository'ni ulang.
3. `render.yaml` aniqlansa, sozlamalarni tasdiqlang. Aks holda Publish Directory: `.`; Build Command bo'sh.
4. Create Static Site tugmasini bosing.
5. Render domenini Supabase Auth URL Configuration'ga kiriting.

## D. Sinov
- Boshqa email bilan ikkinchi foydalanuvchi yarating.
- Birinchi hisobda rasmli e'lon joylang.
- Ikkinchi hisobda e'lonni qidiring va ijara so'rovi yuboring.
- E'lon egasi so'rovni qabul qilsin; Messages bo'limida suhbatni ochib xabar yuboring.
- Admin hisobida Admin bo'limidan shikoyatni ko'rib chiqing.

## E. Muhim xavfsizlik
- `service_role` kalitini hech qachon frontendga yoki GitHub'ga qo'ymang.
- Supabase anon/publishable key frontendda ishlatilishi mumkin, chunki jadval va Storage kirishi RLS siyosatlari bilan cheklanadi.
- Render Static Site 10 foydalanuvchi bilan cheklanmagan. Amaldagi sig'im Supabase/Render tariflari, trafik va limitlariga bog'liq.
- Pullik tranzaksiya yo'q. To'lovni keyin alohida xavfsiz backend va to'lov provayderi bilan integratsiya qilish mumkin.
