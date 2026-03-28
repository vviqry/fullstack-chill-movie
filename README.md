# Fullstack Movie App (Monorepo)

Repositori ini menggabungkan Frontend (`chill-movie-4`) dan Backend (`tugas-adv-be`) ke dalam satu tempat untuk mempermudah pengembangan dan pembelajaran.

## Struktur Project

```text
/
├── backend/    - Node.js + Express API
├── frontend/   - React + Vite Web App
├── README.md   - Dokumentasi ini
└── DOKUMENTASI.md - Catatan belajar & log alur pembuatan (Private/Ignored)
```

## Cara Menjalankan Project

### 1. Persiapan Database (Backend)
- Masuk ke folder `/backend`.
- Salalin `.env.example` ke `.env` dan sesuaikan kredensial MySQL lu.
- Jalankan query di `create_users_table.sql` ke database MySQL lu.
- `npm install`
- `npm run dev` (atau `node index.js`) -> Berjalan di `http://localhost:3000`.

### 2. Persiapan Web App (Frontend)
- Masuk ke folder `/frontend`.
- `npm install`
- `npm run dev` -> Berjalan di `http://localhost:5173`.

---

## Catatan Penting
Project ini menggunakan **Monorepo** dengan riwayat history yang tetap terjaga dari kedua repo asalnya.
Gunakan **DOKUMENTASI.md** untuk mempelajari alur pembuatannya dari nol.
