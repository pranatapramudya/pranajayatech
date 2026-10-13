# Product Requirements Document (PRD) - v28

**Project Name:** PranajayaTech  
**Version:** 28.0 (SaaS Flagship Showcase & Next.js Strict Quality Hardening)  
**Status:** Completed  
**Branch:** main / production  

---

## 1. Konteks & Latar Belakang (Context)
Pranajaya Tech bertransisi dari agensi murni menjadi *Agency & SaaS-Led Ecosystem*. Salah satu produk SaaS unggulan founder adalah **PJTech Kasir UMKM** (`https://www.pjtechumkm.com/`). Produk ini sebelumnya belum tampil di seksi utama *The Proof of Concept / Portfolio*, padahal memiliki nilai jual tinggi untuk konversi calon klien UMKM dan enterprise.

Selain itu, codebase memerlukan audit kepatuhan terhadap kaidah Next.js 16 (App Router), React 19 concurrent features, dan penghapusan seluruh pelanggaran TypeScript/ESLint strict mode.

---

## 2. Rincian Pekerjaan yang Telah Selesai (Completed Work)

### A. Proof of Work Showcase (`Portfolio.tsx`)
1. **Penambahan Item Proyek `pjtechumkm`**:
   - Ditempatkan di urutan terdepan seksi portofolio.
   - Icon: `Store` dari Lucide React dengan aksen emerald/hijau neon.
   - Link live application langsung mengarah ke `https://www.pjtechumkm.com/`.
2. **Kamus Bilingual (i18n)**:
   - File `messages/id.json`: Judul, ringkasan arsitektur (Next.js, Neon Serverless PostgreSQL, Prisma, Thermal Bluetooth POS), problem statement, dan hasil.
   - File `messages/en.json`: Padanan bahasa Inggris dengan copywriting bernilai tinggi.

### B. Standard Operating Procedure (SOP) Next.js Fundamental & Strict Lints
1. **Server Actions Type Safety (`src/actions/submit-lead.ts`)**:
   - Menghapus unused variable `lead` pada operasi `prisma.lead.create`.
   - Menghilangkan `error: any` dan menggantikannya dengan standard error boundary `error: unknown` serta `error instanceof Error ? error.message : ...`.
2. **React 19 Transitions (`src/components/sections/Booking.tsx`)**:
   - Menghapus duplikasi status loading (`isLoading` state) dan menggunakan `isPending` dari React 19 `useTransition` secara optimistik.
   - Membersihkan handling `catch (err: unknown)`.
3. **SSR Hook Synchronization (`src/hooks/use-mobile.ts`)**:
   - Menghilangkan peringatan `react-hooks/set-state-in-effect` dengan menginisialisasi state menggunakan lazy evaluation (`useState(() => ...)`).
4. **Clean Next-Intl Types (`src/components/sections/Products.tsx`)**:
   - Menghapus directive `@ts-ignore` dan menggantinya dengan parameter type casting eksplisit untuk keys dinamis.
5. **Component Cleanup (`src/components/layout/Footer.tsx`)**:
   - Menghapus unused import `ExternalLink`.

### C. Peningkatan Konversi & Estetika Visual (v28.1)
1. **Trust & Social Proof Bar (`Hero.tsx`)**:
   - 4 kartu mikro metrik: *Juara 1 ASN Berprestasi (Sistem RME Sadulur Care)*, *100% Core Web Vitals*, *Next.js Cloud-Native*, *4+ Live Production Systems*.
   - Sinkronisasi teks bilingual pada `messages/id.json` dan `messages/en.json`.
2. **Browser Mockup Frame Chrome (`Portfolio.tsx`)**:
   - Menambahkan bar atas ala macOS (three dots red/yellow/green) + badge pulsing neon *"Production Ready"* pada kartu proyek `pjtechumkm.com` dan portofolio lainnya.
3. **Floating WhatsApp Business CTA (`WhatsAppButton.tsx`)**:
   - Nomor WhatsApp resmi: `085723256427` (`https://wa.me/6285723256427`).
   - Dilengkapi pesan pembuka otomatis (pre-filled text) ramah lead sesuai bahasa user (ID/EN) dan efek hover tooltip.

---

## 3. Kriteria Penerimaan & Verifikasi (Acceptance Criteria)
- [x] `npm run lint` menghasilkan **0 error dan 0 warning**.
- [x] `npm run build` sukses 100% menggunakan compiler Next.js 16 Turbopack dengan output SSG tanpa kendala.
- [x] Kartu `PJTech Kasir UMKM` tampil interaktif dan dapat diklik menuju domain produksi.
- [x] Floating WhatsApp button responsif dan aman untuk konversi WA Bisnis.
