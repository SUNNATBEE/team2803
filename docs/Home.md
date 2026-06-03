# 🏠 Bosh sahifa (Главная) — `/`

**Kim qiladi?** **Aziz** — `src/pages/Home.jsx`

---

## Bu sahifa nima?

Bu saytning **eshigi** — odamlar birinchi marta shu yerga keladi. TRUE sport zali jihozlari haqida tezda tushunishlari kerak.

---

## Nimalar qo‘shishing kerak? (10 yoshlik tushunchada)

### 1. Katta rasm yoki video 🎬
- Zal ichidagi odamlar mashq qilayotgan **katta surat** yoki video qo‘y.
- O‘rtada pushti **play** tugmasi bo‘lsin (videoni bosganda ochiladi deb o‘ylashadi).

### 2. Yugurish yo‘lagi bo‘limi 🏃
- Och ko‘k fon ustida **yugurish yo‘lagi** rasmi.
- Yonida qisqa matn: TRUE FITNESS jihozlari qanday zo‘r ekanini yoz.

### 3. Turli mashinalar kartochkalari 🚴
- Velosiped, elliptik va boshqa mashinalar uchun **kichik rasmlar + qisqa gap**.
- Har biri alohida quti (karta) bo‘lsin.

### 4. Ko‘k belgilar qatori 🎧
- Bir qator ichida kichik **ko‘k ikonkalar**:
  - quloqchin = yordam,
  - tishli g‘ildirak = texnika,
  - va hokazo.
- Har bir ikonka yonida bir jumla.

### 5. Pastdagi forma 📩
- Zal rasmi fonida **ism, telefon** kiritadigan forma.
- «Biz bilan bog‘laning» degan ma’noda.

---

## Eslatma

Header va Footer tayyor — sen faqat `src/pages/Home.jsx` ichidagi kontentni to‘ldirasang bo‘ldi!

---

## 🐙 GitHub — Aziz uchun buyruqlar

**Branch noming:** `aziz/home-page`  
**Fayling:** `src/pages/Home.jsx`  
**To‘liq qo‘llanma:** [GITHUB.md](./GITHUB.md)

### Main ga tegma!

`main` — tayyor, umumiy kod. U yerga **push qilma**. Faqat o‘z branchingizda ishla.

### Birinchi marta

```bash
git clone https://github.com/JAMOA-USERNAME/1-dars.git
cd 1-dars
npm install
git checkout main
git pull origin main
git checkout -b aziz/home-page
```

### Har kuni ish boshlash

```bash
git checkout main
git pull origin main
git checkout aziz/home-page
git merge main
npm run dev
```

### O‘zgarishni saqlash va yuborish

```bash
git add src/pages/Home.jsx
git add src/assets/
git commit -m "Aziz: bosh sahifa hero qismi qo'shildi"
git push -u origin aziz/home-page
```

Keyingi kunlar: `git push` yetadi.

### Boshqalarning kodini olish

Jamoadoshlar PR merge qilgach:

```bash
git checkout main
git pull origin main
git checkout aziz/home-page
git merge main
```

### Tugagach

GitHubda **Pull Request**: `main` ← `aziz/home-page`  
Sarlavha: `Aziz: Home sahifasi tayyor`
