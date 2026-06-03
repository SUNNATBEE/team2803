# ℹ️ Brend haqida (О бренде) — `/about`

**Kim qiladi?** **Bahrom** — `src/pages/About.jsx`

---

## Bu sahifa nima?

TRUE kompaniyasi **kim**, **qachon** paydo bo‘lgan va **nima uchun** yaxshi jihozlar ishlab chiqaradi — shuni hikoya qiladigan sahifa.

---

## Nimalar qo‘shishing kerak?

### 1. Katta matn bloki 📖
- Oq fon ustida **brend tarixi** va falsafasi.
- Oddiy, o‘qish oson paragraflar (3–5 ta bo‘lishi mumkin).

### 2. «Bizning yangiliklar» galereyasi 🖼️
- Sarlavha: **«Наши инновации»** (yoki o‘zbekcha tarjimasi).
- Odamlar maxsus mashinalarda mashq qilayotgan **rasmlar panjarasi** (grid).
- Har rasm bir xil o‘lchamda, chiroyli joylashgan.

### 3. Pastdagi forma (bosh sahifadagidek) 📩
- Yana zal fonida **aloqa formasi**.
- Bosh sahifadagi formani **bir xil** qilish yaxshi (jamoa kelishib oladi).

---

## 10 yoshlik qoida

O‘qiyotgan bola «TRUE uzoq vaqt oldin boshlangan, odamlar uchun qulay mashinalar yasaydi» deb tushunishi kerak.

---

## 🐙 GitHub — Bahrom uchun buyruqlar

**Branch noming:** `bahrom/about-page`  
**Fayling:** `src/pages/About.jsx`  
**To‘liq qo‘llanma:** [GITHUB.md](./GITHUB.md)

### Main ga tegma!

`main` ga to‘g‘ridan-to‘g‘ri commit/push **qilma**. Faqat `bahrom/about-page`.

### Birinchi marta

```bash
git clone https://github.com/JAMOA-USERNAME/1-dars.git
cd 1-dars
npm install
git checkout main
git pull origin main
git checkout -b bahrom/about-page
```

### Har kuni ish boshlash

```bash
git checkout main
git pull origin main
git checkout bahrom/about-page
git merge main
npm run dev
```

### O‘zgarishni saqlash va yuborish

```bash
git add src/pages/About.jsx
git add src/assets/
git commit -m "Bahrom: brend sahifasi matn bloki qo'shildi"
git push -u origin bahrom/about-page
```

Keyingi safar: `git push`

### Boshqalarning kodini olish

```bash
git checkout main
git pull origin main
git checkout bahrom/about-page
git merge main
```

### Tugagach

**Pull Request:** `main` ← `bahrom/about-page`  
Sarlavha: `Bahrom: About sahifasi tayyor`
