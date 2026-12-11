# Landing Page (Portfolio)

Repo ini **hanya landing page publik**. Tidak ada database dan tidak ada login: profil,
project, services, dan testimoni diambil dari API repo `portofolio_AP` (CMS) yang
di-deploy terpisah.

Stack: Next.js 16 (App Router) + TypeScript + Tailwind CSS + Framer Motion

## Setup

```bash
npm install
cp .env.example .env
```

Isi `NEXT_PUBLIC_API_URL` dengan URL CMS (lokal: `http://localhost:3100`).

## Jalankan & tes

```bash
npm run dev -- -p 3101   # http://localhost:3101
npm test                 # link aman, warna project, pemecahan daftar screenshot
```

Halaman butuh CMS sudah jalan dan profilnya terisi; kalau tidak, muncul pesan "Gagal memuat konten".

## Cara kerja

- `lib/api.ts` mengambil data dari CMS **di server** (bentuk `{ data }`, bentuknya dicek dulu)
  dengan `revalidate: 60`: perubahan di CMS tampil maksimal 60 detik kemudian, tanpa redeploy.
- Bahasa (ID/EN, default EN) disimpan di cookie `lang`; teks Inggris konten diambil dari kolom
  terjemahan di CMS.
- Gambar `next/image` hanya dari folder `public/` atau Vercel Blob CMS (lihat `next.config.mjs`).
- CV untuk tombol "My Resume" ada di `public/cv/`; isi "CV URL" di CMS untuk menggantinya.

## Deploy ke Vercel

1. Push ke GitHub; Vercel build otomatis. Commit harus dibuat dengan email akun pemilik
   project Vercel (plan Hobby memblokir commit dari author lain).
2. Set env var `NEXT_PUBLIC_API_URL` = URL produksi CMS.
