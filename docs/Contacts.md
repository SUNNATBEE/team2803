# 📞 Kontaktlar (Контакты) — `/contacts`

**Kim qiladi?** **Sohiba** — `src/pages/Contacts.jsx`

---

## Bu sahifa nima?

TRUE ofisi yoki showroom **qayerda**, qanday **qo‘ng‘iroq** va **email** — hammasi shu yerda.

---

## Nimalar qo‘shishing kerak?

### 1. Katta showroom rasmi 🏪
- Yuqorida TRUE brendli **zal yoki do‘kon ichki** surati.

### 2. Xarita 🗺️
- Katta **xarita** (Google Maps iframe bo‘lishi mumkin).
- Ofis qayerda ekanini ko‘rsatadi.

### 3. Manzil va telefonlar 📋
- Xarita yonida:
  - manzil
  - telefon raqamlar
  - email
- Aniq va o‘qish oson.

### 4. Kichik galereya 🖼️
- Yon yoki pastda showroom **kichik rasmlar** (thumbnail).

---

## 10 yoshlik qoida

Ota-onasi «qayerga boramiz?» desa — bu sahifada **manzil + xarita** bo‘lishi shart.

---

## 🐙 GitHub — Sohiba uchun buyruqlar

**Branch noming:** `sohiba/contacts-page`  
**Fayling:** `src/pages/Contacts.jsx`  
**To‘liq qo‘llanma:** [GITHUB.md](./GITHUB.md)

### Main ga tegma!

`main` ga push qilma. Faqat `sohiba/contacts-page` branchingizda ishlang.

### Birinchi marta

```bash
git clone https://github.com/JAMOA-USERNAME/1-dars.git
cd 1-dars
npm install
git checkout main
git pull origin main
git checkout -b sohiba/contacts-page
```

### Har kuni ish boshlash

```bash
git checkout main
git pull origin main
git checkout sohiba/contacts-page
git merge main
npm run dev
```

### O‘zgarishni saqlash va yuborish

```bash
git add src/pages/Contacts.jsx
git add src/assets/
git commit -m "Sohiba: kontaktlar xaritasi qo'shildi"
git push -u origin sohiba/contacts-page
```

Keyingi safar: `git push`

### Boshqalarning kodini olish

```bash
git checkout main
git pull origin main
git checkout sohiba/contacts-page
git merge main
```

### Tugagach

**Pull Request:** `main` ← `sohiba/contacts-page`  
Sarlavha: `Sohiba: Contacts sahifasi tayyor`
