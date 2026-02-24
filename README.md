# Chill Movie App 🎬

## 🚀 Mission Advance 2: Front-End Completed!

Project ini telah berhasil menyelesaikan tahap **Mission Advance 2** secara penuh. Seluruh requirement teknis dari Step 3 (State Management) dan Step 4 (Integrasi Data API) telah diimplementasikan dan berjalan dengan baik:

* ✅ **State Management (Redux Toolkit):** Menggunakan `@reduxjs/toolkit` dan `react-redux` untuk mengelola state data movies secara global.
* ✅ **Redux Store:** Konfigurasi store (`store.js`) dengan reducer yang terdaftar.
* ✅ **Redux Slice & Reducer:** `moviesSlice.js` dengan initial state array kosong, async thunk `fetchMovies`, dan extraReducers (pending/fulfilled/rejected).
* ✅ **Provider di Root App:** Store terhubung ke root aplikasi (`main.jsx`) via `<Provider>`.
* ✅ **useSelector & useDispatch:** Data ditampilkan di komponen menggunakan `useSelector` dari React Redux.
* ✅ **Zustand (Watchlist):** Tetap menggunakan Zustand untuk state management watchlist — mendukung dua state management library sekaligus.
* ✅ **CRUD Operations:** Fitur Get, Add (POST), Update (PUT), dan Delete data film/profil berjalan dinamis.
* ✅ **Custom Hooks:** `useMovies.js` tersedia sebagai custom hook.
* ✅ **Library Axios:** HTTP client beserta Interceptors untuk *logging*.

*Semua poin penilaian telah terpenuhi!* 🎉

---

## ✅ Fitur yang Telah Diselesaikan

### 1. Implementasi State Management

* **Redux Toolkit** (`store/redux/moviesSlice.js` + `store/redux/store.js`) untuk global state data movies.
* **Zustand** (`store/useWatchlistStore.js`) untuk global state watchlist (add, remove, fetch).
* **useState** untuk state lokal di komponen (form profil, hover card, dll).

### 2. CRUD Data via API

Fitur **Daftar Saya (Watchlist)** & **Profil Saya** dengan operasi lengkap:
* **Create (POST)**: Menambahkan film ke watchlist via Firebase.
* **Read (GET)**: Menampilkan daftar film & profil user dari API.
* **Update (PUT)**: Edit profil user (nama, email, password) via Firebase.
* **Delete**: Menghapus film dari watchlist via Firebase.

### 3. Integrasi Data API ke Tampilan React

* Data movies di-fetch via Redux async thunk (`fetchMovies`) dan disimpan ke Redux store.
* Komponen `Home.jsx` menggunakan `useSelector` untuk mengambil data dari store.
* Komponen `DaftarSaya.jsx` menggunakan Zustand store untuk data watchlist.

### 4. Sisi Interaktif Website

* **Hover Cards**: Efek hover ala Netflix pada kartu film vertikal.
* **Dynamic Routing**: Navigasi antar halaman menggunakan `react-router-dom`.
* **Responsive Design**: Tampilan menyesuaikan desktop, tablet, dan mobile sesuai desain Figma.
* **Skeleton Loading**: Animasi loading placeholder saat data film sedang di-fetch.

### 5. Styling & UI

* Implementasi desain pixel-perfect sesuai mockup Figma.
* Menggunakan **CSS Modules** untuk scoping style yang rapi.
* Semua elemen visual (Warna, Font, Button, Badge) sudah sesuai panduan.

---

## 🗺️ Halaman & Routes

| Route | Halaman | Deskripsi |
| --- | --- | --- |
| `/` | **Home** | Banner Hero, Movie Carousel, Top 10 Badge, Hover Cards |
| `/daftar-saya` | **Daftar Saya** | Koleksi film watchlist user (grid layout) |
| `/profil` | **Profil Saya** | Edit profil user + section Daftar Saya |
| `/login` | **Login** | Halaman login dengan form validation |
| `/register` | **Register** | Halaman registrasi akun baru |

---

## 🛠️ Tech Stack

| Teknologi | Kegunaan |
| --- | --- |
| React 19 + Vite 7 | Framework & Build Tool |
| Axios | HTTP Client untuk API call |
| Redux Toolkit + React Redux | State Management (Movies) |
| Zustand | State Management (Watchlist) |
| React Router DOM | Client-side Routing |
| Firebase Realtime DB | Backend untuk Watchlist & Profil |
| MockAPI | Backend untuk data Film |
| CSS Modules | Scoped styling per komponen |

---

## 📂 Struktur Project

```text
src/
├── components/        # Komponen reusable (Navbar, Footer, MovieRow, HoverCard, dll)
├── data/              # Data film lokal (fallback)
├── hooks/             # Custom hooks (useMovies.js)
├── pages/             # Halaman (Home, Login, Register, DaftarSaya, ProfilSaya)
├── services/          # API layer (api.js — Axios instances + interceptors)
├── store/
│   ├── redux/         # Redux store (store.js + moviesSlice.js)
│   └── useWatchlistStore.js  # Zustand store (watchlist)
├── App.jsx            # Root component + routing
└── main.jsx           # Entry point + Redux Provider
```

---

## 🚀 Cara Menjalankan Project

1. Clone repository ini.
2. Install dependencies:
```bash
npm install
```

3. Buat file `.env` di root project:
```env
VITE_API_BASE_URL=https://your-mockapi-url.mockapi.io
VITE_FIREBASE_DB_URL=https://your-firebase-db.firebasedatabase.app
```

4. Jalankan server development:
```bash
npm run dev
```

5. Buka di browser: `http://localhost:5173`
