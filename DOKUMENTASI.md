# 📘 DOKUMENTASI PROJECT — CHILL MOVIE

> **Dokumen ini menjelaskan cara kerja project Chill Movie dari NOL untuk kamu yang baru belajar.**
> Mulai dari instalasi, struktur folder, alur kerja aplikasi, hingga cara deploy ke Vercel — semua dibahas step by step.

---

## 📋 Daftar Isi

1. [Tentang Project](#1-tentang-project)
2. [Tech Stack & Alasan Penggunaan](#2-tech-stack--alasan-penggunaan)
3. [Struktur Folder Project](#3-struktur-folder-project)
4. [Cara Kerja Aplikasi (Alur Data)](#4-cara-kerja-aplikasi-alur-data)
5. [Setup Project dari Nol (Terminal Commands)](#5-setup-project-dari-nol-terminal-commands)
6. [Penjelasan Fitur Utama](#6-penjelasan-fitur-utama)
7. [Deploy ke Vercel](#7-deploy-ke-vercel)
8. [Environment Variables](#8-environment-variables)
9. [Troubleshooting / FAQ](#9-troubleshooting--faq)

---

## 1. Tentang Project

**Chill Movie** adalah website streaming film (clone Netflix/Chill) yang dibangun sebagai **Special Mission** dalam Bootcamp Fullstack Harisenin.com.

Website ini memungkinkan pengguna untuk:
- 🎬 Melihat katalog film dan series yang sudah dikategorikan
- 📺 Melanjutkan tontonan, melihat Top Rating, Film Trending, dan Rilis Baru
- ➕ Menambahkan film ke **Daftar Saya (Watchlist)**
- 👤 Mengelola profil akun pengguna
- 🔐 Melakukan **Register** dan **Login** dengan autentikasi JWT
- 📧 Verifikasi email saat registrasi via Nodemailer

---

## 2. Tech Stack & Alasan Penggunaan

### 🖥️ Frontend

| Teknologi | Versi | Alasan Penggunaan |
|-----------|-------|-------------------|
| **Next.js** | 16.2.1 | Framework React modern yang mendukung **Server-Side Rendering (SSR)** dan **API Routes** dalam satu project. Kita tidak perlu membuat server backend terpisah. |
| **React** | 19.2.4 | Library UI paling populer untuk membangun antarmuka berbasis komponen (component-based). Mudah dipelajari dan banyak komunitasnya. |
| **Tailwind CSS** | v4 | Framework CSS utility-first yang mempercepat styling. Cukup tulis class langsung di HTML, tidak perlu buat file CSS terpisah untuk setiap elemen. |
| **CSS Modules** | built-in | Digunakan di beberapa komponen (MovieRow, HoverCard, Hero, dsb.) untuk styling yang terisolasi per komponen agar tidak bentrok dengan class lain. |

### ⚙️ State Management

| Teknologi | Alasan Penggunaan |
|-----------|-------------------|
| **Redux Toolkit** (RTK) | Untuk mengelola state **daftar film utama** secara global. Redux dipilih karena merupakan standar industri dan diajarkan di bootcamp. `createAsyncThunk` memudahkan fetching data async. |
| **Zustand** | Untuk mengelola state **Watchlist** secara terpisah. Zustand dipilih karena lebih ringan dan simpel dibanding Redux untuk fitur yang lebih kecil. Ini juga mendemonstrasikan kemampuan menggunakan **dua state manager** sekaligus. |

### 🛠️ Backend (API Routes di Next.js)

| Teknologi | Alasan Penggunaan |
|-----------|-------------------|
| **Next.js API Routes** | Fitur bawaan Next.js yang memungkinkan kita membuat REST API di folder `src/app/api/`. Tidak perlu setup Express.js terpisah. |
| **MySQL** (via Aiven Cloud) | Database relasional untuk menyimpan data film, user, dan watchlist. Dipilih karena sudah dipelajari di bootcamp dan cocok untuk data terstruktur. |
| **mysql2** | Driver Node.js untuk koneksi MySQL. Versi `promise` memungkinkan penggunaan `async/await`. |
| **bcrypt** | Library untuk mengenkripsi (hashing) password user sebelum disimpan ke database. Standar keamanan wajib. |
| **jsonwebtoken (JWT)** | Library untuk membuat dan memverifikasi token autentikasi. Setiap user yang login mendapat token JWT yang dikirim di header setiap request. |
| **nodemailer** | Library untuk mengirim email verifikasi saat user register. Menggunakan SMTP Gmail. |
| **uuid** | Library untuk membuat token verifikasi email yang unik dan acak. |

### 📡 HTTP Client & Data Fetching

| Teknologi | Alasan Penggunaan |
|-----------|-------------------|
| **Axios** | HTTP Client untuk mengirim request dari frontend ke backend API. Lebih mudah dipakai dibanding `fetch()` bawaan browser, terutama untuk interceptors dan error handling. |

### 🚀 Deployment & Tools

| Teknologi | Alasan Penggunaan |
|-----------|-------------------|
| **Vercel** | Platform hosting terbaik untuk Next.js (dibuat oleh tim yang sama). Deploy otomatis setiap kali push ke GitHub. Gratis untuk project personal. |
| **GitHub** | Version control untuk menyimpan dan mengelola kode. Terintegrasi langsung dengan Vercel. |
| **Aiven** | Cloud database (MySQL) gratis yang bisa diakses dari mana saja, termasuk dari Vercel. |

---

## 3. Struktur Folder Project

```
Special Mission/
├── public/                    # File statis (gambar, ikon, dsb.)
│   ├── hero.png              # Gambar hero banner
│   ├── avatar.png            # Avatar profil default
│   ├── H_*.png               # Gambar film horizontal
│   ├── V_*.png               # Gambar film vertikal (poster)
│   └── ...
│
├── src/
│   ├── app/                   # 📂 ROUTING & API (Next.js App Router)
│   │   ├── page.jsx          # Halaman utama (/) → render Home
│   │   ├── layout.jsx        # Layout global (wrapper)
│   │   ├── globals.css       # CSS global
│   │   ├── StoreProvider.jsx # Provider Redux untuk seluruh app
│   │   ├── login/            # Halaman /login
│   │   ├── register/         # Halaman /register
│   │   ├── profil/           # Halaman /profil
│   │   ├── daftar-saya/      # Halaman /daftar-saya (Watchlist)
│   │   └── api/              # 📂 BACKEND API ROUTES
│   │       ├── auth/
│   │       │   ├── login/route.js      # POST /api/auth/login
│   │       │   └── register/route.js   # POST /api/auth/register
│   │       ├── movies/route.js         # GET & POST /api/movies
│   │       ├── watchlist/route.js      # GET, POST, DELETE /api/watchlist
│   │       └── verify-email/route.js   # GET /api/verify-email
│   │
│   ├── components/            # 📂 KOMPONEN UI REUSABLE
│   │   ├── Navbar/           # Navigasi atas
│   │   ├── Hero/             # Banner utama di Beranda
│   │   ├── MovieRow/         # Baris film + slider horizontal
│   │   ├── HoverCard/        # Card pop-up saat hover film
│   │   ├── Footer/           # Footer
│   │   ├── Badges/           # Badge "Episode Baru" & "Top 10"
│   │   ├── Button/           # Komponen tombol reusable
│   │   ├── ChillLogo/        # Logo Chill
│   │   ├── Layout/           # Layout untuk halaman Auth
│   │   └── MovieSkeleton/    # Skeleton loading animation
│   │
│   ├── screens/               # 📂 HALAMAN UTAMA (Page Content)
│   │   ├── Home/             # Konten halaman Beranda
│   │   ├── Login/            # Konten halaman Login
│   │   ├── Register/         # Konten halaman Register
│   │   ├── DaftarSaya/       # Konten halaman Watchlist
│   │   └── ProfilSaya/       # Konten halaman Profil
│   │
│   ├── services/              # 📂 LOGIC BISNIS & API CALLS
│   │   ├── api.js            # Fungsi frontend: login, getMovies, watchlist, dsb.
│   │   ├── movieService.js   # Query MySQL untuk CRUD film
│   │   ├── userService.js    # Query MySQL untuk auth (login, register)
│   │   └── watchlistService.js # Query MySQL untuk watchlist
│   │
│   ├── store/                 # 📂 STATE MANAGEMENT
│   │   ├── redux/
│   │   │   ├── store.js      # Konfigurasi Redux Store
│   │   │   └── moviesSlice.js # Redux Slice untuk data film
│   │   └── useWatchlistStore.js # Zustand Store untuk Watchlist
│   │
│   ├── lib/                   # 📂 UTILITY / HELPER
│   │   ├── db.js             # Koneksi MySQL Pool
│   │   └── authMiddleware.js # Middleware verifikasi JWT Token
│   │
│   ├── data/                  # 📂 DATA STATIS (Fallback)
│   │   └── movies.js         # Data film dummy untuk offline mode
│   │
│   └── hooks/                 # 📂 CUSTOM HOOKS (opsional)
│
├── .env                       # ⚠️ Environment variables (JANGAN di-push!)
├── .gitignore                 # File yang diabaikan Git
├── package.json               # Dependensi project
├── next.config.mjs            # Konfigurasi Next.js
└── tailwind.config.js         # Konfigurasi Tailwind CSS
```

---

## 4. Cara Kerja Aplikasi (Alur Data)

### 🔄 Alur Umum (Saat User Buka Website)

```
Browser (User)
    │
    ▼
┌─────────────────────────────┐
│   Next.js App Router        │
│   (src/app/page.jsx)        │
│   Render komponen <Home />  │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│   Home.jsx                  │
│   ┌───────────────────────┐ │
│   │ useEffect → dispatch  │ │
│   │ (fetchMovies)         │ │
│   │ + fetchWatchlist()    │ │
│   └───────────┬───────────┘ │
└───────────────┼─────────────┘
                │
    ┌───────────┴───────────┐
    ▼                       ▼
┌──────────┐          ┌──────────┐
│ Redux    │          │ Zustand  │
│ (Movies) │          │(Watchl.) │
│          │          │          │
│ Calls    │          │ Calls    │
│ api.js   │          │ api.js   │
│ getMov() │          │ getWL()  │
└────┬─────┘          └────┬─────┘
     │                     │
     ▼                     ▼
┌─────────────────────────────┐
│   Axios (api.js)            │
│   GET /api/movies           │
│   GET /api/watchlist        │
│   (+ Bearer Token di Header)│
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│   API Routes (Backend)      │
│   src/app/api/movies/       │
│   src/app/api/watchlist/    │
│                             │
│   1. verifyToken(req)       │
│   2. Query MySQL (db.js)    │
│   3. Return JSON response   │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│   MySQL Database (Aiven)    │
│   Tabel: SeriesFilm, users, │
│          watchlist           │
└─────────────────────────────┘
```

### 🔐 Alur Login

```
1. User isi form Login → klik "Masuk"
2. Frontend panggil api.js → login({ email, password })
3. Axios POST /api/auth/login
4. Backend:
   - Cari user di DB berdasarkan email
   - Bandingkan password (bcrypt.compare)
   - Jika cocok → generate JWT Token
   - Return { token, user }
5. Frontend simpan token & user ke localStorage
6. Redirect ke halaman Beranda (/)
7. Setiap request selanjutnya → token dikirim di Header
```

### ➕ Alur Add to Watchlist

```
1. User hover film → muncul HoverCard
2. Klik tombol "+" → handleWatchlistClick()
3. Zustand Store → addToWatchlist(movie)
4. api.js → addWatchlistItem(movie)
5. Axios POST /api/watchlist { movieId: movie.id }
6. Backend:
   - verifyToken → ambil user.id
   - INSERT INTO watchlist (user_id, movie_id)
   - Return movie data
7. Zustand update state → UI otomatis re-render
8. Tombol "+" berubah jadi "✕" (sudah di watchlist)
```

---

## 5. Setup Project dari Nol (Terminal Commands)

### Step 1: Install Node.js

Pastikan kamu sudah install [Node.js](https://nodejs.org/) (versi 18 ke atas).

```bash
# Cek versi Node.js
node -v
# Output contoh: v18.17.0

# Cek versi npm
npm -v
# Output contoh: 9.6.7
```

### Step 2: Buat Project Next.js Baru

```bash
# Buat project Next.js baru (interaktif)
npx -y create-next-app@latest ./

# Saat ditanya:
# ✔ Would you like to use TypeScript? → No
# ✔ Would you like to use ESLint? → Yes
# ✔ Would you like to use Tailwind CSS? → Yes
# ✔ Would you like to use `src/` directory? → Yes
# ✔ Would you like to use App Router? → Yes
# ✔ Would you like to customize the import alias? → No
```

### Step 3: Install Dependensi Tambahan

```bash
# State Management
npm install @reduxjs/toolkit react-redux zustand

# HTTP Client
npm install axios

# Backend: Database & Auth
npm install mysql2 bcrypt jsonwebtoken uuid nodemailer dotenv
```

### Step 4: Setup Environment Variables

Buat file `.env` di root project:

```env
# Firebase (opsional, untuk Realtime DB)
NEXT_PUBLIC_FIREBASE_DB_URL=https://your-firebase-url.firebasedatabase.app

# Email Verification (Gmail SMTP)
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=your-app-password

# JWT Secret (bisa isi apapun, jangan share)
JWT_SECRET=rahasia_super_aman_123

# MySQL Database (contoh pakai Aiven)
DB_HOST=mysql-xxxxx.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=your-db-password
DB_NAME=defaultdb
DB_PORT=24466
DB_SSL=true
```

### Step 5: Buat Database & Tabel di MySQL

```sql
-- Tabel Users
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullname VARCHAR(100),
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255) NOT NULL,
  verification_token VARCHAR(255),
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Film
CREATE TABLE SeriesFilm (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(50),
  image VARCHAR(500),
  rating VARCHAR(20),
  deskripsi TEXT,
  tahun_rilis INT,
  isNewEpisode BOOLEAN DEFAULT FALSE,
  isTop10 BOOLEAN DEFAULT FALSE
);

-- Tabel Watchlist
CREATE TABLE watchlist (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  movie_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_movie (user_id, movie_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (movie_id) REFERENCES SeriesFilm(id)
);
```

### Step 6: Jalankan di Lokal

```bash
# Jalankan development server
npm run dev

# Buka browser → http://localhost:3000
```

### Step 7: Push ke GitHub

```bash
# Inisialisasi Git (jika belum)
git init

# Tambahkan semua file
git add .

# Commit pertama
git commit -m "Initial commit: Chill Movie"

# Hubungkan ke repository GitHub
git remote add origin https://github.com/username/nama-repo.git

# Push ke branch main
git push -u origin main
```

---

## 6. Penjelasan Fitur Utama

### 🏠 Halaman Beranda (Home)
- Menampilkan **Hero Banner** film unggulan
- 4 baris film: Melanjutkan Tonton, Top Rating, Film Trending, Rilis Baru
- Setiap film bisa di-hover untuk melihat **HoverCard** dengan tombol watchlist

### 🔐 Autentikasi (Login & Register)
- Register: User mendaftar dengan username + password
- Login: User masuk dengan email/username + password
- JWT Token disimpan di localStorage untuk mengakses API yang dilindungi
- Fitur **"Masuk sebagai tamu"** menggunakan akun demo bawaan

### 📋 Daftar Saya (Watchlist)
- Halaman khusus menampilkan film yang sudah ditambahkan user
- Film bisa ditambah (klik +) atau dihapus (klik ✕) dari hover card
- Data tersinkronisasi realtime berkat Zustand reactive state

### 👤 Profil Saya
- Menampilkan info profil user (nama, email, password)
- Bisa edit nama pengguna dan password
- Menampilkan section "Subscribe/Berlangganan"
- Preview daftar watchlist di bagian bawah

---

## 7. Deploy ke Vercel

### Step 1: Buat Akun Vercel
Daftar di [vercel.com](https://vercel.com) dan hubungkan akun GitHub-mu.

### Step 2: Import Project
1. Klik **"Add New Project"**
2. Pilih repository GitHub kamu
3. Vercel akan otomatis mendeteksi bahwa ini project Next.js
4. Klik **Deploy**

### Step 3: Set Environment Variables
1. Buka **Project Settings** → **Environment Variables**
2. Masukkan SEMUA variabel dari file `.env` kamu:
   - `NEXT_PUBLIC_FIREBASE_DB_URL`
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `JWT_SECRET` ⚠️ (perhatikan EJAANnya, jangan typo!)
   - `DB_HOST`
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_NAME`
   - `DB_PORT`
   - `DB_SSL`
3. Klik **Save**

### Step 4: Redeploy
> ⚠️ **PENTING:** Setelah mengubah Environment Variables, kamu WAJIB melakukan **Redeploy**!

1. Buka tab **Deployments**
2. Klik titik tiga (⋯) pada deployment teratas
3. Pilih **Redeploy**
4. Tunggu sampai status hijau ✅

### Step 5: Akses Website
Website kamu sekarang live di: `https://nama-project.vercel.app`

---

## 8. Environment Variables

| Variable | Contoh | Fungsi |
|----------|--------|--------|
| `NEXT_PUBLIC_FIREBASE_DB_URL` | `https://xxx.firebasedatabase.app` | URL Firebase Realtime DB (opsional) |
| `EMAIL_USER` | `email@gmail.com` | Email untuk kirim verifikasi |
| `EMAIL_PASS` | `xxxx xxxx xxxx xxxx` | App Password Gmail (bukan password biasa!) |
| `JWT_SECRET` | `rahasia_super_aman_123` | Kunci rahasia untuk sign JWT Token |
| `DB_HOST` | `mysql-xxx.aivencloud.com` | Host database MySQL |
| `DB_USER` | `avnadmin` | Username database |
| `DB_PASSWORD` | `AVNS_xxxxx` | Password database |
| `DB_NAME` | `defaultdb` | Nama database |
| `DB_PORT` | `24466` | Port database |
| `DB_SSL` | `true` | Aktifkan SSL untuk koneksi aman |

---

## 9. Troubleshooting / FAQ

### ❓ "Error 500 saat mengambil data film"
**Penyebab:** Database MySQL tidak bisa dihubungi.
**Solusi:**
- Cek apakah Environment Variables di Vercel sudah benar semua
- Pastikan database Aiven masih aktif (belum expired)
- Setelah mengubah env vars, **WAJIB Redeploy**

### ❓ "Error 401 Unauthorized"
**Penyebab:** Token JWT tidak ada/invalid.
**Solusi:**
- Pastikan kamu sudah **Login** terlebih dahulu
- Cek apakah `JWT_SECRET` di Vercel tepat (bukan `JMT_SECRET` atau typo lain)
- Coba login ulang

### ❓ "connect ECONNREFUSED 127.0.0.1:3306"
**Penyebab:** Aplikasi mencoba terhubung ke MySQL lokal (localhost), bukan ke cloud.
**Solusi:** Environment Variables belum terpasang di Vercel. Set ulang dan Redeploy.

### ❓ "Tombol Add to Watchlist tidak bisa diklik"
**Penyebab:** Bisa karena z-index CSS atau user belum login.
**Solusi:**
- Login terlebih dahulu untuk mendapat token
- Jika di production, aplikasi akan otomatis fallback ke localStorage

### ❓ "Gambar film tidak muncul"
**Penyebab:** File gambar belum ada di folder `public/`.
**Solusi:** Pastikan semua file gambar (`.png`) sudah ada di `public/` sesuai nama di data.

---

> 📌 **Catatan:** Dokumen ini dibuat untuk keperluan belajar pribadi.
> Jika ada pertanyaan, buka kembali dokumen ini sebagai referensi utama.

---

*Dibuat dengan ❤️ untuk Fullstack Bootcamp Harisenin — 2026*
