# Evid Wijaya (`@epidoey`) — Portfolio & Ratecard Studio v2.0

Portofolio personal & ratecard layanan resmi **Evid Wijaya (`@epidoey` / 黄玉金)** — **Full-Stack Developer & AI Social Media Video Editor**.

Dibangun ulang sepenuhnya (React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Framer Motion + Lottie) dengan mengombinasikan identitas visual dari **Canva Portfolio 14-slide** (`#071E2B` Deep Ocean Teal + `#CC5731` Burnt Terracotta + wide geometric typography `Unbounded` & `Plus Jakarta Sans`), struktur editorial visual-first, **Quick Review bergaya Instagram Story**, galeri **14 proyek live GitHub** (dengan screenshot asli Playwright), serta **Ratecard transparan** + panduan **Revisi Minor vs Mayor**.

---

## Fitur Utama

- **Instagram Story Quick Review (`@epidoey`):** Pengalaman 8-slide seperti membuka IG Story asli (bar progres tersegmentasi auto-advance, tap kiri/kanan, tekan-tahan jeda, swipe mobile, pintasan keyboard, dan kolom balas langsung ke WhatsApp).
- **Dual Identity Visual Studio:** Memadukan ilustrasi unDraw bernuansa terracotta `#CC5731`, animasi motion Lottie JSON, dan 23 logo resmi Devicon/Simple Icons.
- **14 Proyek Live GitHub:** Dilengkapi screenshot asli hasil Playwright, filter kategori (`Web & SaaS`, `Creative & Motion`, `Company Profile`, `AI & Tools`), dan modal detail + tautan Live Demo & GitHub Repo.
- **Ratecard Layanan Lengkap:**
  - **AI Editor Social Media (Gemini Neon / Carbon):** Paket 12 Video (`Rp 1.600.000`, A-Roll Real Talent + B-Roll Animation atau Full Animation) & Satuan 1 Video (`Rp 185.000`, max 3 menit) — brief jelas, gratis 4x tiket revisi.
  - **Jasa Web Company Profile:** Basic Package (`Rp 500.000` + cPanel sederhana & Include Hosting 1 Tahun) & Source Code Only (`Rp 300.000`) — gratis 4x tiket revisi.
  - **Panduan Revisi Minor vs Mayor:** Penjelasan standar industri yang transparan untuk layanan Video & Web + Alur Kerja 5 Langkah.
- **Unduh CV Asli 2026 (PDF):** Langsung mengunduh [`EVID_WIJAYA_CV_2026.pdf`](./public/EVID_WIJAYA_CV_2026.pdf).

---

## Dokumentasi Proyek

- **Product Requirements Document:** [`PRD.md`](./PRD.md)
- **Semantic Design System:** [`DESIGN.md`](./DESIGN.md)
- **Pre-Launch Security Docs:** [`docs/security/`](./docs/security/) (`SECURITY-REQUIREMENTS.md`, `THREAT-MODEL.md`, `SECURITY-ARCHITECTURE.md`, `SECURITY-CHECKLIST.md`)

---

## Menjalankan & Verifikasi Lokal

```bash
npm install
npm run dev        # Server pengembangan lokal
npm run typecheck  # Cek TypeScript ketat
npm test           # Jalankan unit test Vitest
npm run lint       # Lint dengan Oxlint
npm run build      # Build produksi untuk Vercel
```

---

## Hosting

Di-deploy di **Vercel** (`vercel.json` sudah menyertakan header keamanan CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, dan cache aset statis).
