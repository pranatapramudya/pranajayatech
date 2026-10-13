# PranajayaTech - Solusi Digital Profesional

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## Deskripsi

**PranajayaTech** adalah platform profil agensi digital modern yang dirancang untuk memberikan performa tingkat tinggi (Hyper-Responsive) dan pengalaman pengguna yang luar biasa. Dibangun dengan arsitektur _production-ready_, sistem ini mengedepankan desain *zero-latency*, keamanan tingkat tinggi pada form, serta infrastruktur *serverless* yang terukur. Kami menyediakan solusi mulai dari pembuatan landing page hingga aplikasi tingkat enterprise.

## Tech Stack

Proyek ini dibangun menggunakan teknologi mutakhir berikut:

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Server Actions, Edge/Node Runtime)
- **Database & Auth:** [Supabase](https://supabase.com/) (PostgreSQL)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) dengan dukungan Framer Motion untuk animasi.
- **Email Notification:** [Resend API](https://resend.com/)
- **Keamanan (Anti-Spam):** [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/)
- **Internasionalisasi (i18n):** `next-intl` untuk dukungan Multi-Bahasa (ID/EN)

## Changelog / Release Notes

### v28.1 - Aesthetic Trust System & Instant WhatsApp Lead Conversion

- **Trust & Social Proof Bar (Hero):** Menambahkan 4 badge kredibilitas di bawah CTA Hero (*Juara 1 ASN Berprestasi RME*, *100% Core Web Vitals Guaranteed*, *Next.js Cloud-Native Architecture*, dan *4+ Live Production Systems*) untuk memberikan validasi instan kepada calon klien.
- **Interactive Browser Mockup Chrome (Portfolio):** Menyematkan styling browser frame macOS (three control dots merah-kuning-hijau + status pill neon *"Production Ready"*) pada kartu proyek `pjtechumkm.com` dan showcase lainnya agar produk langsung terlihat nyata dan bukan sekadar konsep.
- **Floating WhatsApp Business Direct CTA:** Mengintegrasikan widget WhatsApp mengambang (`https://wa.me/6285723256427`) dengan pre-filled message dinamis (Bahasa Indonesia & Inggris), radar pulse animation, serta tooltip interaktif yang ramah bagi calon leads tanpa membebani performa halaman.

### v28.0 - SaaS Flagship (pjtechumkm.com) & Next.js Strict Codebase Hardening

- **Proof of Work (Portfolio Showcase):** Menambahkan produk SaaS flagship **PJTech Kasir UMKM** (`https://www.pjtechumkm.com/`) ke dalam seksi utama Portfolio lengkap dengan metadata, kartu showcase dengan icon store neon emerald, dan CTA interaktif.
- **Bilingual Content (i18n):** Menyempurnakan deskripsi arsitektur, problem-statement, dan hasil implementasi (Kitchen Display System & WhatsApp tracking) di kamus `id.json` dan `en.json`.
- **Strict Linting & Type Safety:** Menghapus seluruh error `@typescript-eslint/no-explicit-any` pada Server Actions (`submit-lead.ts`) dan form handler (`Booking.tsx`), digantikan dengan type-safe error narrowing (`unknown` + `instanceof Error`).
- **Hook SSR Synchronization:** Memperbaiki peringatan `react-hooks/set-state-in-effect` pada hook `use-mobile.ts` dengan lazy initial state evaluation untuk menghindari cascading re-render.
- **React 19 Concurrent Migration:** Membersihkan state redundan `isLoading` pada form kontak dan mempercayakan status loading murni ke React 19 `useTransition` (`isPending`).
- **Zero ESLint/TypeScript Warnings:** Memastikan command `npm run lint` dan `npm run build` berhasil 100% tanpa error maupun peringatan.

- **Portfolio Layout & UX:** Mengubah grid portofolio menjadi responsif (1 kolom di Mobile untuk keterbacaan teks maksimal, 2 kolom di Desktop).
- **Classic Numeric Pagination:** Mengimplementasikan fitur paginasi angka (*Client-Side Slicing* dengan `useState`) pada seksi Portofolio untuk menjaga UX dan memastikan skor Lighthouse TBT tetap 100/100 tanpa membebani load awal.
- **Workflow Section:** Membuat komponen *Server Component* baru untuk alur kerja (Konsultasi hingga Go-Live) menggunakan UI *Vertical Timeline* (*Zigzag* di Desktop, *Left-anchored* di Mobile) lengkap dengan dukungan bilingual (i18n).
- **Navigation Integration:** Memperbarui menu Navbar (Desktop) dan Sidebar (Mobile) dengan tautan *smooth scroll anchor* (`#workflow`) yang ditempatkan strategis di antara menu Portofolio dan Harga.
- **Broad SEO Scope (B2B & B2C):** Menyempurnakan metadata global (`layout.tsx`) dengan *Title Tag*, *Keywords*, dan *Description* baru yang menargetkan pasar pengembangan E-Commerce dan Consumer Apps, agar relevan dengan proyek portofolio seperti KKF Label.

### v15.0 - Hyper-Responsive UI & Zero Latency Routing

- **Database & Infrastructure Fix:** Berhasil mengatasi error `ENOTFOUND` dengan memulihkan (resume) project database Supabase dan memastikan injeksi environment variables (`DATABASE_URL`, `RESEND_API_KEY`, Turnstile keys) di Vercel sudah bersih tanpa komentar/typo.
- **Scroll Performance Optimization (60 FPS):** Menghilangkan *scroll lag* di area Hero Section dengan mengoptimasi efek blur/glow. Beban rendering dipindahkan secara penuh ke GPU menggunakan `will-change: transform, opacity;` dan teknik CSS *paint isolation* (`contain: strict`).
- **Zero-Delay UI & Mobile Optimization:** Menghilangkan jeda tap 300ms di perangkat mobile secara global menggunakan `touch-action: manipulation;` serta mengoptimasi durasi transisi pseudo-class `:active` (dengan *startTransition* di state lokal) agar tombol merespons di bawah 50 milidetik.
- **Routing Fix:** Memperbaiki tombol **"Lihat Portofolio"** yang sebelumnya tidak responsif karena masalah tumpukan *z-index* dan mengganti/menegaskan penggunaan komponen `<Link>` dari Next.js, sehingga fitur *background prefetching* aktif dan transisi halaman menjadi instan.

## Getting Started

Panduan untuk menjalankan proyek PranajayaTech di lingkungan lokal Anda.

### 1. Clone Repositori

```bash
git clone https://github.com/username/pranajaya-tech.git
cd pranajaya-tech
```

### 2. Instalasi Dependencies

Instal semua library yang dibutuhkan menggunakan npm (direkomendasikan Node.js v18+):

```bash
npm install
```

### 3. Konfigurasi Environment Variables

Buat file `.env` di root direktori dengan menyalin dari `.env.example` (jika ada), lalu isi variabel berikut:

```env
# Supabase Database URL (Pooling/Session)
DATABASE_URL="postgresql://[user]:[password]@db.[project-ref].supabase.co:5432/postgres"

# Resend API
RESEND_API_KEY="re_..."
CONTACT_EMAIL="your-email@example.com"

# Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY="0x4A..."
TURNSTILE_SECRET_KEY="0x4A..."
```

### 4. Jalankan Server Development

Mulai server development Next.js:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda untuk melihat hasilnya.

## Deployment

Aplikasi ini siap di-deploy secara instan ke **Vercel**. Pastikan semua _Environment Variables_ di atas telah dimasukkan ke dashboard Vercel pada bagian _Settings > Environment Variables_ sebelum melakukan *Build & Deploy*.
