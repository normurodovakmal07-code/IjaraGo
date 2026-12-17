# IjaraGo

**Sotib olma — kerak bo‘lsa, ijaraga ol!**

IjaraGo (BirgaFoydalan loyihasi) odamlar o‘z buyumlarini ijaraga berib daromad topadigan va kerakli buyumni arzonroq ijaraga oladigan platforma prototipi.

## Imkoniyatlar (1-versiya)

- Ro‘yxatdan o‘tish (demo)
- Buyum joylash: rasm, tavsif, narx, hudud, mavjud vaqt
- Qidiruv va filtrlar: hudud, narx, toifa
- Ijara so‘rovi: sana tanlash, narx va 10% komissiya hisobi
- Egasi bilan chat
- Reyting va sharhlar
- Buyurtmalar tarixi va holatlari
- Admin panel: e’lonlar, shikoyatlar, foydalanuvchilar

Keyingi bosqich: to‘lov, depozit, elektron shartnoma, yetkazib berish.

## Ishga tushirish

Build kerak emas. Oddiy HTML, CSS va JavaScript.

```bash
# variant 1: index.html ni brauzerda oching
# variant 2: mahalliy server
python3 -m http.server 8000
# keyin http://localhost:8000
```

## Papka tuzilmasi

```
IjaraGo/
├── index.html
├── css/style.css
├── js/app.js
├── .github/workflows/pages.yml   # GitHub Pages avtomatik joylash
├── LICENSE
└── README.md
```

## GitHub ga yuklash

```bash
cd IjaraGo
git init
git add .
git commit -m "IjaraGo prototipi"
git branch -M main
git remote add origin https://github.com/<foydalanuvchi>/IjaraGo.git
git push -u origin main
```

Keyin repoda **Settings → Pages → Source: GitHub Actions** ni tanlang. Sayt `https://<foydalanuvchi>.github.io/IjaraGo/` manzilida ochiladi.

## Eslatma

Ma’lumotlar demo va faqat brauzer xotirasida saqlanadi. Haqiqiy backend (hisoblar, rasmlar, buyurtmalar bazasi) hali yo‘q.

Daromad namunasi: 100 000 so‘m ijara, 10% komissiya = 10 000 so‘m, egasiga 90 000 so‘m. To‘lov provayderi xarajatlari va soliqlar hisobga olinmagan.
