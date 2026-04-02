# 📘 Dokumentasi Belajar: Alur Pembuatan Monorepo Fullstack

Halo! Dokumentasi ini dibuat khusus buat lu yang mau paham alur "dari nol" proses penggabungan dan pengembangan project Fullstack ini. Karena lu bilang "karbitan", gua susun ini supaya logis dan enak dibaca.

---

## 🚀 Fase 1: Inisialisasi Project (Backend Terlebih Dahulu)

Biasanya, kalau bikin Fullstack, kita mulai dari "otak" alias API-nya dulu.

### Langkah-langkah Terminal:
1. `npm init -y` -> Bikin `package.json` kosong.
2. `npm install express mysql2 dotenv bcrypt jsonwebtoken multer nodemailer uuid` -> Install bumbu-bumbu dapur BE.
3. **Alur Coding:** 
   - Bikin `config.js` buat konek ke Database.
   - Bikin `userService.js` buat Register (Encrypt password pakai `bcrypt`) & Login (Bikin token `jwt`).
   - Bikin `movieService.js` buat CRUD film data (pake SQL query).
   - Terakhir, `index.js` buat nyatuin semua endpoint API.

---

## 🎨 Fase 2: Pembuatan Frontend (UI/UX)

Setelah API siap, baru kita bikin mukanya.

### Langkah-langkah Terminal:
1. `npm create vite@latest frontend -- --template react` -> Bikin template React + Vite.
2. `npm install axios react-router-dom @reduxjs/toolkit react-redux zustand` -> Install tools buat navigasi, state management, dan panggil API.
3. **Alur Coding:**
   - Setting `axios` di `services/api.js` buat tembak API Backend (localhost:3000).
   - Bikin `pages/Login` & `pages/Register` yang kirim data ke API.
   - Simpan token JWT hasil login ke LocalStorage / Zustand biar user tetep login pas reload.

---

## 📦 Fase 3: Penggabungan (Monorepo)

Ini fase yang baru aja kita kerjain! Kenapa digabung? Biar lu gak pusing ngurus 2 repo GitHub.

### Log Terminal (Alur yang Gua Lakukan):
1. **Init Repo Baru:** `git init` di root folder.
2. **Setup Gitignore:** Biar `node_modules` gak ikutan ke-push.
3. **Merge History BE:** 
   ```bash
   git remote add be_remote https://github.com/vviqry/tugas-adv-be.git
   git fetch be_remote
   git subtree add --prefix=backend be_remote main
   ```
4. **Merge History FE:**
   ```bash
   git remote add fe_remote https://github.com/vviqry/chill-movie-4.git
   git fetch fe_remote
   git subtree add --prefix=frontend fe_remote main
   ```

---

## 🛠️ Tips Troubleshooting (Kalau Error)

1. **Error DB Connection:** Cek apakah MySQL lu udah nyala dan username/password di `.env` sudah bener.
2. **Error CORS:** Kalau Frontend gak bisa hit Backend, pastikan di Backend sudah pasang middleware CORS (gua liat di `index.js` lu belum ada, mungkin perlu ditambahin `npm install cors`).
3. **Port Conflict:** Jangan jalankan 2 aplikasi di port yang sama. (Standard: 3000 & 5173).

---

## 💡 Pesan Buat "Fullstack Karbitan"
Gak usah pusing kalo belum hafal sintaks. Yang penting lu paham **Alur Data**-nya:
`User Input di FE` -> `Axios kirim ke API` -> `API cek di DB` -> `API kirim Response balik ke FE` -> `FE Update UI`.

Semangat belajarnya! 🔥
