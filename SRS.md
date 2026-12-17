# IjaraGo — Software Requirements Specification (SRS)

**Versiya:** 1.0 · **Sana:** 17.12.2026 · **Standart asos:** ISO/IEC/IEEE 29148 uslubidagi 8 bo'limli tuzilma.

## 1. Kirish
### 1.1 Maqsad
IjaraGo jismoniy shaxslarga kundalik buyumlarni ijaraga berish va olish imkonini beruvchi ommaviy veb-platformadir.
### 1.2 Qamrov
Tizim e'lonlar katalogi, qidiruv, foydalanuvchi akkaunti, ijara so'rovlari, ichki xabarlar, baholash va shikoyat moderatsiyasini qamrab oladi. Onlayn pul tranzaksiyalari ushbu versiya doirasiga kirmaydi.
### 1.3 Atamalar
FR — funksional talab; NFR — nofunksional talab; RLS — Row Level Security; SRS — Software Requirements Specification.

## 2. Umumiy tavsif
### 2.1 Mahsulot istiqboli
IjaraGo brauzerda ishlaydigan responsive web-ilova. Frontend Render Static Site'da joylashadi; Supabase Auth, PostgreSQL va Storage xizmatlarini taqdim etadi.
### 2.2 Foydalanuvchilar
Mehmon, ro'yxatdan o'tgan foydalanuvchi (ijarachi yoki buyum egasi), administrator.
### 2.3 Cheklovlar
Internet talab qilinadi. Email tasdiqlash va parolni tiklash uchun SMTP sozlanishi kerak. To'lov provayderi ulanmagan. Rasmlar JPEG/PNG/WebP, 5 MB gacha.
### 2.4 Taxminlar
Supabase va Render xizmatlari mavjud, foydalanuvchilar qonuniy buyumlarni e'lon qiladi va ijara shartlarini o'zaro kelishadi.

## 3. Tizim talablari
### 3.1 Funksional talablar
- FR-01: Tizim mehmonlarga e'lonlar ro'yxatini ko'rsatishi SHART.
- FR-02: Tizim ro'yxatdan o'tish va email/parol bilan kirishni ta'minlashi SHART.
- FR-03: Foydalanuvchi parolni tiklash so'rovini yubora olishi SHART.
- FR-04: Foydalanuvchi e'lonlarni matn bo'yicha qidira olishi SHART.
- FR-05: Foydalanuvchi e'lonlarni kategoriya bo'yicha filtrlashi SHART.
- FR-06: Foydalanuvchi e'lonlarni hudud bo'yicha filtrlashi SHART.
- FR-07: Foydalanuvchi e'lonlarni narx bo'yicha saralashi SHART.
- FR-08: Tizim autentifikatsiyalangan foydalanuvchiga rasmli e'lon yaratishga ruxsat berishi SHART.
- FR-09: E'lon egasi o'z e'lonini tahrirlay olishi SHART.
- FR-10: E'lon egasi o'z e'lonini o'chira olishi SHART.
- FR-11: Ijarachi boshqa foydalanuvchining e'loniga sana va muddat bilan so'rov yubora olishi SHART.
- FR-12: E'lon egasi ijara so'rovini qabul yoki rad eta olishi SHART.
- FR-13: Ijarachi va e'lon egasi shaxsiy suhbat orqali xabar almasha olishi SHART.
- FR-14: Ijara so'rovi qabul qilingan/yakunlanganidan keyin ijarachi baho va sharh qoldira olishi SHART.
- FR-15: Foydalanuvchi nomaqbul e'lon haqida shikoyat yubora olishi SHART.
- FR-16: Administrator shikoyatlarni ko'rib chiqib e'lonni yashira olishi SHART.
### 3.2 Nofunksional talablar
- NFR-01: Interfeys 360 px dan 1920 px gacha ekran kengligida gorizontal scrollsiz ishlashi KERAK.
- NFR-02: Oddiy internet sharoitida asosiy katalog sahifasi 4 soniyadan kam vaqtda yuklanishi MAQSAD QILINADI.
- NFR-03: Har bir rasm 5 MB bilan cheklanishi SHART.
- NFR-04: Parol autentifikatsiyasi Supabase Auth orqali amalga oshirilishi SHART; parol ilova jadvalida saqlanmasligi KERAK.
- NFR-05: Barcha asosiy jadvallarda RLS yoqilgan bo'lishi SHART.
- NFR-06: Foydalanuvchi faqat o'z e'lonini tahrirlashi/o'chirishi SHART.
- NFR-07: Maxfiy kalit (`service_role`) brauzer kodiga joylanmasligi SHART.
- NFR-08: Ilova Chrome, Edge, Firefox va Safari'ning zamonaviy versiyalarida ishlashi MAQSAD QILINADI.

## 4. Tashqi interfeys talablari
### 4.1 Foydalanuvchi interfeysi
O'zbek tilidagi responsive sahifalar: katalog, autentifikatsiya, e'lon formasi, shaxsiy e'lonlar, ijara so'rovlari, xabarlar va admin moderatsiyasi.
### 4.2 Dasturiy interfeys
Supabase JavaScript SDK v2; Supabase Auth, PostgREST, PostgreSQL RLS va Storage API.
### 4.3 Aloqa interfeysi
HTTPS orqali brauzer-server aloqasi.

## 5. Tizim xususiyatlari va Use Case'lar
### 5.1 Actor'lar
1. Foydalanuvchi (umumiy actor)
2. Ijarachi (Foydalanuvchidan meros oladi)
3. Buyum egasi (Foydalanuvchidan meros oladi)
4. Administrator
5. Supabase Auth/Storage (tashqi xizmat)
### 5.2 Use Case'lar
UC-01 Ro'yxatdan o'tish; UC-02 Tizimga kirish; UC-03 Parolni tiklash; UC-04 E'lonlarni ko'rish; UC-05 Qidirish; UC-06 Filtrlash/saralash; UC-07 E'lon joylash; UC-08 E'lonni tahrirlash; UC-09 E'lonni o'chirish; UC-10 Ijara so'rovi yuborish; UC-11 So'rovni ko'rib chiqish; UC-12 Xabar almashish; UC-13 Baholash; UC-14 Shikoyat yuborish; UC-15 E'lonni moderatsiya qilish; UC-16 Ijara so'rovlarini ko'rish.
### 5.3 Munosabatlar
- `include`: UC-07 E'lon joylash → rasm yuklash; UC-10 Ijara so'rovi → so'rov ma'lumotlarini tekshirish.
- `extend`: UC-04 E'lonlarni ko'rish ← UC-14 Shikoyat yuborish; UC-11 So'rovni ko'rib chiqish ← UC-12 Xabar almashish.
- Generalization: Ijarachi va Buyum egasi umumiy Foydalanuvchi actoridan meros oladi.
### 5.4 Batafsil Use Case spetsifikatsiyalari

**UC-07 — E'lon joylash**
- Asosiy actor: Buyum egasi.
- Maqsad: buyumni ijaraga berish uchun katalogga chiqarish.
- Old shartlar: foydalanuvchi tizimga kirgan; Supabase sessiyasi faol.
- Trigger: foydalanuvchi “E'lon” tugmasini bosadi.
- Asosiy oqim: (1) tizim e'lon formasini ko'rsatadi; (2) foydalanuvchi nom, kategoriya, narx, hudud va tavsifni kiritadi; (3) rasm tanlaydi; (4) tizim format va 5 MB hajm limitini tekshiradi; (5) rasm Storage'ga yuklanadi; (6) e'lon ma'lumotlari bazaga yoziladi; (7) katalog yangilanadi.
- Muqobil oqimlar: majburiy maydon bo'sh bo'lsa, tizim xato xabarini ko'rsatadi; rasm turi/hajmi noto'g'ri bo'lsa yuklash rad etiladi; server xatosida e'lon saqlanmaydi va foydalanuvchiga xabar beriladi.
- Keyingi holat: e'lon `published` holatida katalogda ko'rinadi.
- Qabul mezoni: yangi e'lon ikkinchi foydalanuvchi sessiyasida ham ko'rinishi kerak.

**UC-10 — Ijara so'rovi yuborish**
- Asosiy actor: Ijarachi.
- Maqsad: tanlangan buyumni muayyan sanadan boshlab ijaraga olishni so'rash.
- Old shartlar: foydalanuvchi tizimga kirgan; e'lon `published`; foydalanuvchi e'lon egasi emas.
- Trigger: foydalanuvchi e'londagi “Ijara so'rash” tugmasini bosadi.
- Asosiy oqim: (1) tizim sana, muddat va izoh formasini ko'rsatadi; (2) ijarachi boshlanish sanasi va 1–90 kunlik muddatni kiritadi; (3) tizim qiymatlarni tekshiradi; (4) so'rov `pending` holatida saqlanadi; (5) trigger ijarachi va buyum egasi uchun shaxsiy suhbat yaratadi; (6) tizim muvaffaqiyat xabarini ko'rsatadi.
- Muqobil oqimlar: sana kiritilmasa yoki muddat 1–90 oralig'idan tashqarida bo'lsa, so'rov yuborilmaydi; o'z e'loniga so'rov yuborish taqiqlanadi; e'lon mavjud yoki faol bo'lmasa, ma'lumotlar bazasi so'rovni rad etadi.
- Keyingi holat: buyum egasi so'rovni ko'radi va qabul/rad etadi; ishtirokchilar suhbat orqali yozishadi.
- Qabul mezoni: so'rov egasining kabinetida ko'rinishi, begona foydalanuvchiga ko'rinmasligi va tegishli suhbat yaratilishi kerak.

## 6. Boshqa talablar
Ma'lumotlar minimallashtiriladi; e'lon kartasida email/telefon ommaga chiqarilmaydi. Foydalanuvchilar noqonuniy yoki xavfli buyumlarni joylashtirmasligi kerak. Tizim pul tranzaksiyasini bajarmaydi.

## 7. Tekshirish va qabul mezonlari
- 2 ta alohida hisob yaratiladi; biri e'lon joylaydi, ikkinchisi katalogda ko'radi.
- Ijarachi so'rov yuboradi; e'lon egasi uni qabul/rad eta oladi.
- Ishtirokchilar suhbat ochib xabar yubora oladi.
- O'zga foydalanuvchining e'lonini tahrirlash/o'chirish RLS tomonidan rad etiladi.
- Nomaqbul e'lon haqida shikoyat yuboriladi; admin e'lonni yashira oladi.
- Rasm limiti va ruxsat etilgan formatlar tekshiriladi.
- Mobil va desktop o'lchamlarida interfeys tekshiriladi.

## 8. Ilova, izohlar va cheklovlar
### 8.1 Deploy
Render Static Site + Supabase; batafsil qadamlar `README.md` va `SETUP.md` fayllarida.
### 8.2 UML
Use Case diagrammasi `UseCase_Diagram.puml` faylida.
### 8.3 Versiya chegarasi
Onlayn to'lov, telefon OTP, xarita, avtomatik bandlik kalendari va to'liq profil tahrirlash ushbu versiyada kiritilmagan. Ommaviy ishlab chiqarishdan oldin SMTP, zaxira nusxa, monitoring, spam/rate limit va maxfiylik hujjatlari sozlanishi lozim.
