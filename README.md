# Polinsight 5.0 — Integrated Communication System for 2029 Electoral

Platform intelijen komunikasi publik, pemetaan sentimen elektoral, dan pemantauan kinerja 200 media afiliasi berbasis **React 19**, **TanStack Start**, **Nitro**, **Tailwind CSS**, dan **Supabase**.

Proyek ini sepenuhnya **mandiri (standalone)** dan dapat di-deploy secara fleksibel ke berbagai penyedia cloud (**Vercel**, **Cloudflare Pages/Workers**, **Netlify**, **Railway**, **Render**, maupun **VPS / Docker**).

---

## Teknologi Utama

- **Framework:** React 19 + TanStack Start + TanStack Router
- **Universal Server Build:** Nitro (otomatis mendeteksi Vercel, Cloudflare, Netlify, atau Node.js server)
- **Styling & UI:** Tailwind CSS v4 + Radix UI + Lucide Icons
- **Visualisasi Data:** Recharts + Cytoscape
- **Backend & Auth:** Supabase (Auth Email/Password, Google OAuth, Postgres + RLS)

---

## Menjalankan Secara Lokal

### 1. Prasyarat
- Node.js 20+ dan npm

### 2. Instalasi & Konfigurasi Environment
Salin `.env.example` menjadi `.env` lalu isi kredensial Supabase Anda:

```sh
cp .env.example .env
npm install
```

Variabel environment utama:
- `VITE_SUPABASE_URL` — URL project Supabase Anda
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Publishable / Anon key Supabase Anda
- `SUPABASE_SERVICE_ROLE_KEY` *(opsional, hanya untuk operasi server admin)*
- `CRON_SECRET_TOKEN` *(opsional, untuk otorisasi endpoint cron scraping)*

### 3. Setup Database Supabase Mandiri (Opsional jika pindah dari instance lama)
1. Buat project baru di [supabase.com](https://supabase.com).
2. Buka **SQL Editor** di dashboard Supabase, lalu jalankan isi file [`schema.sql`](./schema.sql) (atau file di folder `supabase/migrations/`).
3. Salin **Project URL** dan **Anon / Publishable Key** ke `.env`.

### 4. Jalankan Server Pengembangan
```sh
npm run dev
```
Aplikasi berjalan di `http://localhost:8080`.

### 5. Pengujian
```sh
npx tsc --noEmit
npm test
```

---

## Panduan Deploy Fleksibel

Aplikasi ini menggunakan **Nitro** sehingga perintah `npm run build` otomatis menyesuaikan format output sesuai target platform Anda:

### 1. Deploy ke Vercel (Otomatis / Zero-Config)
1. Push repository ke GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repository ini.
3. Tambahkan Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. Klik **Deploy**. (`vercel.json` dan Nitro otomatis membangun `.vercel/output`).

### 2. Deploy ke Cloudflare Pages / Workers
1. Hubungkan repository ke **Cloudflare Pages**.
2. Set **Build command**: `npm run build` (Nitro otomatis mendeteksi `CF_PAGES=1` atau set env `NITRO_PRESET=cloudflare_module`).
3. Set Environment Variables Supabase dan klik **Save and Deploy**.

### 3. Deploy ke Netlify
1. Hubungkan repository ke **Netlify**.
2. Set **Build command**: `npm run build` (Nitro otomatis mendeteksi `NETLIFY=true` atau set env `NITRO_PRESET=netlify`).
3. Tambahkan Environment Variables Supabase dan deploy.

### 4. Deploy ke VPS / Railway / Render / Docker (Node.js)
```sh
npm install
npm run build
npm run start
```
Server produksi berjalan via `node .output/server/index.mjs`. Anda juga dapat memaksa target build tertentu secara manual menggunakan variabel `NITRO_PRESET` (`vercel`, `cloudflare_module`, `netlify`, `node_server`, `bun`, `deno`).
