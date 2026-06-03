# 🐙 GitHub — jamoa qanday ishlaydi?

Bu qo‘llanma **barcha o‘quvchilar** uchun. `main` branchga **to‘g‘ridan-to‘g‘ri yozmang** — faqat o‘z branchingizda ishlang.

---

## 0-qoida (eng muhim)

| ✅ Qiling | ❌ Qilmang |
|-----------|------------|
| O‘z branchingizda ishlang | `main` da kod yozmang |
| Kichik-kichik commit qiling | Boshqaning faylini o‘zgartirmang |
| Tugagach **Pull Request** oching | `main` ga `push --force` qilmang |

---

## 1. Reponi kompyuterga olish (birinchi marta)

```bash
git clone https://github.com/JAMOA-USERNAME/1-dars.git
cd 1-dars
npm install
npm run dev
```

`JAMOA-USERNAME` o‘rniga jamoa reponingiz haqiqiy manzilini qo‘ying.

---

## 2. `main` ni yangilab olish (ish boshlashdan oldin)

Har safar ishga o'tishdan oldin:

```bash
git checkout main
git pull origin main
```

Bu — jamoadagi **eng so‘nggi tayyor kod**ni olish.

---

## 3. O‘z branchingizni ochish

**Main da qolmang** — yangi branch yarating:

```bash
git checkout -b SIZNING-BRANCH-NOMINGIZ
```

Misol (Aziz uchun):

```bash
git checkout -b aziz/home-page
```

Boshqalar o‘z `.md` faylida o‘z branch nomini ko‘radi.

---

## 4. Kod yozish va saqlash (commit)

Faqat **o‘z sahifa faylingiz** (masalan `src/pages/Home.jsx`) va kerak bo‘lsa `src/assets/` ichidagi rasmlar.

```bash
# Nima o'zgarganini ko'rish
git status

# Faqat o'z fayllaringizni qo'shing
git add src/pages/Home.jsx
git add src/assets/

# Yoki bitta fayl:
git add src/pages/Home.jsx

# Commit — izohni aniq yozing
git commit -m "Aziz: bosh sahifa hero qismi qo'shildi"
```

**Yaxshi commit xabari:** `Ism: nima qildim`  
**Yomon:** `fix`, `update`, `aaa`

---

## 5. GitHubga yuborish (push)

Birinchi marta shu branchni yuborayotganda:

```bash
git push -u origin SIZNING-BRANCH-NOMINGIZ
```

Keyingi safarlar:

```bash
git push
```

---

## 6. Boshqalarning o‘zgarishlarini olish

Jamoadoshlar `main` ga PR orqali qo‘shganda, siz ham yangilab oling:

```bash
git checkout main
git pull origin main
git checkout SIZNING-BRANCH-NOMINGIZ
git merge main
```

Agar **konflikt** chiqsa — ustozga yoki jamoadoshga ayting, birga hal qiling.  
`main` dagi fayllarni qo‘lda buzib yubormang.

---

## 7. Pull Request (PR) ochish

1. GitHubda repoga kiring.
2. **Compare & pull request** tugmasi chiqadi (branch push qilgandan keyin).
3. **base:** `main` ← **compare:** sizning branchingiz.
4. Sarlavha: `Aziz: Home sahifasi` (ism + sahifa).
5. Tavsif: nima qo‘shdingiz, 2–3 jumla.
6. **Create pull request**.
7. Ustoz **review** qiladi va **Merge** qiladi.

**PR ochilguncha `main` ga merge qilmang** — faqat ustoz/jamoa lead merge qiladi.

---

## 8. Tez-tez ishlatiladigan buyruqlar

```bash
git status              # nima o'zgardi?
git branch              # qaysi branchdasiz?
git checkout main       # main ga o'tish
git checkout aziz/home-page   # o'z branchga qaytish
git log --oneline -5    # oxirgi 5 ta commit
git pull origin main    # main ni yangilash
git push                # o'z branchni yuborish
```

---

## 9. Muammo bo‘lsa

| Muammo | Yechim |
|--------|--------|
| `main` da qolib ketdim | `git checkout SIZNING-BRANCH` |
| Push rad etildi | Avval `git pull origin main`, keyin `git push` |
| Boshqa fayl o‘zgardi | `git checkout -- fayl-nomi` (o‘zgarishni bekor qiladi) |
| Hammasi chalkash | Ustozga yozing, branch nomingizni ayting |

---

## Branch nomlari (jamoa)

| O‘quvchi | Branch nomi |
|----------|-------------|
| Aziz | `aziz/home-page` |
| Bahrom | `bahrom/about-page` |
| Ayub | `ayub/advantages-page` |
| Behruz | `behruz/open-club-page` |
| Sohiba | `sohiba/contacts-page` |
