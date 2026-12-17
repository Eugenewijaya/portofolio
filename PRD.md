# PRD — Evid Wijaya (`@epidoey`) Personal Portfolio & Ratecard Studio v2.0

> **Repository:** `Eugenewijaya/portofolio`  
> **Hosting Target:** Vercel (`https://evidwijaya.com`, alias `https://evid-portofolio.vercel.app`)  
> **Owner:** Evid Wijaya (`@epidoey` / 黄玉金) — Full-Stack Developer & AI Social Media Video Editor  
> **Status:** Complete Rebuild (replacing legacy template)  
> **Date:** 2026-12-16

---

## 1. Latar Belakang & Tujuan Produk

Repositori `portofolio` sebelumnya tidak lagi merepresentasikan identitas, karya produksi, dan layanan aktif Evid Wijaya di tahun 2026. Versi 2.0 ini membangun ulang seluruh website portofolio dari nol menjadi satu etalase personal yang:

1. **Menggabungkan Identitas Ganda ("A Boy with Palugada"):** Memposisikan Evid Wijaya secara seimbang sebagai **Full-Stack Web & App Developer** sekaligus **AI Social Media Video & Motion Editor** (ditenagai workflow Gemini Neon / Carbon).
2. **Menyatukan Gaya Visual Referensi (Anti-Futuristik, Anti-Slop):**
   - **DNA Brand Canva Portfolio (`evid-wijaya-portofolio.my.canva.site`, 14 slide):** Palet *Deep Ocean Teal* (`#071E2B`–`#0F3D4E`), aksen tunggal *Burnt Terracotta* (`#CC5731`), tipografi *wide bold geometric display* (`Unbounded`) + *neo-grotesque* (`Plus Jakarta Sans`) + CJK `黄玉金`, tekstur *film grain* halus, bingkai foto tipis, dan panah arsitektural.
   - **Struktur & Ritme Video Referensi 1 (`@reedcode.id` — `nadi.`):** Setiap section super bersih, minim kalimat (visual-first dengan ilustrasi/Lottie/mockup), alternasi permukaan *Warm Editorial Cream* (`#F6F2EB`), serta **Bottom Chapter Dock** bernomor (`01`–`06`) dengan indikator progres aktif.
   - **Galeri Editorial Video Referensi 2 (`@aaksanurirwan` — `JAWA`):** Section showcase karya berlatar gelap editorial dengan **asymmetric bento layout** (kartu unggulan besar kiri + 2 kartu bertumpuk kanan + katalog filter interaktif) dilengkapi nomor indeks (`01 / 12`) dan screenshot proyek asli hasil Playwright.
   - **Kerangka & Interaksi File HTML Acuan (tanpa gaya futuristik/3D sci-fi dan tanpa data fiktif):** Mengadopsi fitur **Quick Review ala Instagram Story**, navigasi mulus, filter kategori, modal detail proyek, dan unduh CV asli PDF.
3. **Konversi Klien Langsung lewat Ratecard Transparan:** Menyediakan paket **AI Editor Social Media** dan **Jasa Web Company Profile** lengkap dengan syarat brief, kuota revisi, dan panduan standar **Revisi Minor vs Mayor** agar klien langsung paham dan siap order via WhatsApp.
4. **100% Data Factual & Aset Asli:** Tidak ada metrik fiktif, tidak ada elemen gambar buatan AI slop. Seluruh data diambil dari `EVID_WIJAYA_CV_2026.docx_(1).pdf`, audit 14 slide Canva, dan README + screenshot Playwright dari proyek GitHub `Eugenewijaya`. Seluruh logo brand, ilustrasi vektor, dan animasi Lottie diambil dari pustaka open-source terverifikasi (Simple Icons, Devicon, unDraw, Lottie JSON).

---

## 2. Target Pengguna & Skenario Utama

| Persona | Tujuan Utama | Alur Utama di Website |
|---|---|---|
| **Recruiter / HR / Hiring Manager** | Menilai latar belakang, pengalaman, dan proyek nyata Evid dalam < 60 detik | Klik **Quick Review (IG Story)** → lihat ringkasan visual 8 slide → klik **Download CV PDF** (`EVID_WIJAYA_CV_2026.pdf`) atau cek **Karya GitHub** |
| **Brand / UMKM / Creator (Klien Video)** | Mencari AI Video Editor untuk konten rutin TikTok/Reels/Shorts | Lompat ke **Ratecard → AI Editor Social Media** → bandingkan paket 12 Video (Rp 1,6jt) vs 1 Video (Rp 185rb) → baca aturan **Revisi Minor/Mayor** → klik **Order via WhatsApp** |
| **Owner Bisnis / Organisasi (Klien Web)** | Membutuhkan website Company Profile cepat, rapi, dan terjangkau | Cek contoh web live (`Star Champs Indonesia`, `Outing SCI`, `TheraCare`) → buka **Ratecard → Web Company Profile** (Basic Rp 500rb + Hosting 1 Thn / Source Code Rp 300rb) → klik **Order via WhatsApp** |

---

## 3. Arsitektur Informasi & Daftar Section

Semua section didesain **ringkas, rendah teks (visual-first)**, dan saling bergantian ritme visual (gelap *Deep Ocean Teal* ↔ terang *Warm Cream*):

### 3.1 Top Editorial Navigation
- Brand lockup: `@EPIDOEY` (mengacu ke Slide 1 Canva).
- Menu ringkas: `Peran`, `Karya`, `Ratecard`, `Karir`, `Kontak`.
- 2 tombol aksi: **Story** (dengan cincin gradien IG Story untuk membuka Quick Review) & **CV PDF** (unduh langsung CV asli 2026).

### 3.2 Section 01 — Hero Editorial & IG Story Highlight Rings *(Deep Ocean Teal)*
- Layout asimetris (kiri tipografi & aksi, kanan potret studio `/avatar.png` berbingkai putih tipis dengan bokeh terracotta hangat).
- Headline display *wide bold*: `EVID WIJAYA` + aksen `黄玉金` + label `A BOY WITH PALUGADA`.
- Tagline 1 baris: **Full-Stack Developer & AI Social Media Video Editor**.
- **Instagram Story Highlights Strip:** 5 lingkaran interaktif bergaya IG Highlight (`Intro`, `Apps`, `Video`, `Ratecard`, `Kontak`) yang membuka Quick Review langsung pada slide terkait.
- Primary CTA: **Buka Quick Review (IG Story)** + tombol sekunder **Unduh CV PDF**.

### 3.3 Section 02 — Dual-Role Studio & Ekosistem Tools *(Warm Cream)*
- Layout asimetris 2 jalur (bukan grid 3 kotak seragam):
  - **Track A — Developer & System Builder:** Ilustrasi unDraw terracotta + animasi Lottie *coding* + highlight proyek sistem nyata (*TheraCare*, *Outing SCI*, *Meja Digital Rust*, *Company Profile*).
  - **Track B — AI Content & Motion Editor:** Ilustrasi unDraw terracotta + animasi Lottie *motion/creative* + highlight pencapaian nyata (`200+` desain & `+200%` growth `@starchamp.id`, A-Roll + B-Roll Animation / Full Animation berbasis Gemini Neon/Carbon).
- **Official Brand Logos Strip:** Logo resmi dari Devicon & Simple Icons (React, Next.js, TypeScript, Tailwind CSS, Node.js, Python, Rust, Google Cloud, Vercel, Google Gemini, Canva, Figma, Meta, OpenCV, PostgreSQL, GitHub).

### 3.4 Section 03 — Selected Works / Karya GitHub *(Deep Ocean Dark — gaya `JAWA`)*
- Filter kategori: `Semua`, `Web & SaaS`, `Creative & Motion`, `Company Profile`, `AI & Tools`.
- **Featured Asymmetric Bento (3 Proyek Utama):** 1 kartu besar kiri + 2 kartu bertumpuk kanan dengan indeks `01 / 12` dan screenshot live Playwright.
- **Project Archive Grid:** Menampilkan proyek nyata terverifikasi dari akun GitHub `Eugenewijaya` beserta screenshot Playwright & data README asli:
  1. `seeyou-babe-photobooth` — Editorial LDR Photobooth & 9:16 IG Story Video Export
  2. `star-champs` — Star Champs Indonesia Company Profile Landing Page
  3. `theracare-parent` — TheraCare Therapy Center SaaS (Thesis & Operational System)
  4. `evid-skill` — Super-Master Antigravity Skill, Vision & MCP Suite (118+ repos)
  5. `phantomcast` — Desktop Virtual Camera, AR Face Filter, VTuber Studio & Voice DSP
  6. `outing-sci-2026` — Event Command Center (Next.js 15 + Google Sheets API v4)
  7. `sci-dekstop` — Meja Digital & Cartoon Dock (Native Rust + Slint Windows App)
  8. `spinyin-lyric` — Liquid Glass Lyrics Stage & Offline Mandarin-Pinyin Spotify
  9. `lordos-cloud-desktop` — Cloud Virtual Desktop 24/7 on Vercel + Cloud Firestore
  10. `nikahfix` — Cinematic Netflix-Inspired Digital Wedding Invitation + QR Check-in
  11. `aac-sci` — Web AAC Communication Board untuk Anak Berkebutuhan Khusus
  12. `antigravity-telebridge` — Miss Yuki v2.0 24/7 Telegram Webhook Command Studio
  13. `my-image-gue` — Browser-Side AI Photo Editor (Remove BG, Upscaler, Vectorizer)
  14. `ho10memo` — A Journey Together Editorial Appreciation Web (Buddhist Worship)
- Klik kartu membuka **Project Detail Modal** (screenshot besar, ringkasan fitur dari README, tech badges, tombol **Live Demo** & **GitHub Repo**).

### 3.5 Section 04 — Ratecard Layanan & Panduan Revisi *(Warm Cream)*
Menggunakan ilustrasi editorial unDraw + animasi Lottie ringan agar minim teks namun sangat jelas dan meyakinkan:

#### A. AI Editor Social Media *(Ditenagai Gemini Neon / Carbon)*
| Paket | Harga | Rincian & Format | Syarat & Revisi |
|---|---|---|---|
| **Paket 12 Video Konten** *(Best Value)* | **Rp 1.600.000** *(~Rp 133rb/video)* | Pilih **A-Roll Real Talent + B-Roll Animation**, atau **Full Animation**. Cocok untuk stok konten TikTok/Reels/Shorts bulanan. | Brief wajib jelas sebelum produksi · **Gratis 4x Tiket Revisi** |
| **Paket Satuan (1 Video)** | **Rp 185.000** | Durasi maksimal **3 menit**. Bisa **A-Roll Real Talent + B-Roll Animation** atau **Full Animation**. | Brief wajib jelas sebelum produksi · **Gratis 4x Tiket Revisi** |

#### B. Jasa Web Company Profile
| Paket | Harga | Rincian & Deliverable | Syarat & Revisi |
|---|---|---|---|
| **Basic Package (All-In)** *(Rekomendasi)* | **Rp 500.000** | Website Company Profile modern & responsif **+ cPanel sederhana** + **Include Hosting 1 Tahun** (terima beres siap online). | Brief konten & aset bisnis jelas · **Gratis 4x Tiket Revisi** |
| **Source Code Only** | **Rp 300.000** | Full source code rapi & bersih siap deploy mandiri ke hosting/Vercel sendiri + panduan deploy singkat. | Brief konten & aset bisnis jelas · **Gratis 4x Tiket Revisi** |

#### C. Panduan Standar Revisi Minor vs Mayor *(Transparan & Adil)*
- **Definisi 1 Tiket Revisi:** 1 kali pengajuan daftar poin revisi yang dikumpulkan jadi satu (*consolidated list*), bukan chat terpisah per satu kata/elemen.
- **Revisi Minor (Gratis dalam kuota 4x Tiket):**
  - *Video:* koreksi typo teks/subtitle, penyesuaian volume BGM/SFX, trim tipis durasi/pacing, ganti warna/font teks ringan, penyesuaian posisi overlay.
  - *Web:* ubah teks/copywriting, ganti gambar/logo/kontak, penyesuaian warna aksen/ukuran teks minor, perbaiki tautan tombol.
- **Revisi Mayor (Di luar kuota gratis — dikenakan penyesuaian biaya/scope baru):**
  - *Video:* ganti konsep/gaya total, ubah naskah/voice-over ulang dari awal, perpanjang durasi melampaui batas paket (3 menit), atau mengganti seluruh footage A-roll setelah proses render selesai.
  - *Web:* rombak total struktur layout/tema, tambah halaman atau modul fitur baru di luar company profile (misal keranjang belanja/payment gateway/login multi-role), atau ubah arsitektur backend.
- **Alur Kerja 5 Tahap (dari Canva Slide 5):** `01 Brief Jelas` → `02 Konsep` → `03 Produksi` → `04 Revisi (Max 4 Tiket)` → `05 Final Handover`.
- Setiap kartu paket dilengkapi tombol **Order via WhatsApp** yang langsung mengisi template pesan paket ke WhatsApp Evid.

### 3.6 Section 05 — Jejak Karir, Event, Sertifikat & Partner *(Warm Stone)*
- Timeline ringkas faktual dari CV 2026 & Canva (tanpa paragraf panjang):
  - **Star Champs Indonesia** — Full-Time Graphic Designer & System Builder (`2025 – Sekarang`): `200+` desain, `+200%` growth `@starchamp.id`, *TheraCare*, Head PIC Seminar *"The Journey of Hope"* (`100+` peserta), PIC Tenant *Walk for Autism 2025* & *SPEKIX 2025*.
  - **Sagara Karya Kreanusati** — Founder / Commissioner (`2024 – 2026`).
  - **Bangkit Academy 2024 (MSIB)** — Cloud Computing Cohort (`464 jam`), Capstone *PadiCare API*.
  - **KLB HIMPSI 2024** — Koordinator Sistem Informasi & Fotografer (Novotel TangCity, web registrasi & e-voting).
  - **Freelance Graphic Designer & Video Editor** (`2022 – 2024`) — Canva & CapCut.
  - **BEM STMIK Kuwera** — Ketua BEM (`2023 – 2024`) & Tim Dokumentasi (`2022 – 2023`) · S1 Sistem Informasi **IPK 3.88/4.00**.
- **Sertifikasi Terverifikasi:** 4 Google Cloud Badges + KOMINFO & EFFION Video Content Creator Batch 2.
- **Client & Partner Strip:** Star Champs Indonesia, Sagara Karya Kreanusati, Buddhist Worship, Bangkit Academy, KLB HIMPSI 2024, STMIK Kuwera, Great Eastern Life Indonesia (kolaborasi seminar).

### 3.7 Section 06 — Work With Me / Kontak *(Deep Ocean Teal — Canva Slide 14)*
- Foto candid Evid (`/evid-candid.jpg`) berdampingan dengan headline `WORK WITH ME.` dan tombol aksi langsung:
  - WhatsApp (`0895 2609 0649` — pre-filled quick brief composer)
  - Email (`evidwijaya@gmail.com` — 1-click copy + mailto)
  - Instagram (`@epidoey`), LinkedIn (`evid-wijaya`), GitHub (`Eugenewijaya`), Canva Deck (`evid-wijaya-portofolio.my.canva.site`)
  - Unduh CV Asli PDF (`/EVID_WIJAYA_CV_2026.pdf`).

### 3.8 Floating Bottom Chapter Dock *(Terinspirasi Video 1 `nadi.`)*
- Dock melayang di bagian bawah desktop/tablet dengan 6 chapter bernomor (`01 Intro`, `02 Role`, `03 Karya`, `04 Ratecard`, `05 Karir`, `06 Kontak`) yang menyala otomatis mengikuti scroll aktif (*IntersectionObserver*) dengan bar aksen `#CC5731`.

### 3.9 Fullscreen Quick Review — Instagram Story Mode (`@epidoey`)
- Dibuka dari tombol navbar, Hero CTA, atau lingkaran IG Highlights.
- Tampilan menyerupai **Instagram Stories asli**:
  - Desktop: bingkai vertikal `9:16` di tengah layar dengan *peek* buram slide sebelumnya/berikutnya di sisi kiri-kanan + tombol panah navigasi.
  - Mobile: fullscreen `100dvh` vertikal.
  - Bar progres tersegmentasi di bagian atas (8 slide, auto-advance `5.5s` via `requestAnimationFrame`), header avatar `@epidoey`, tombol Pause/Play & Close (`×`).
  - Interaksi autentik IG Story: **Tap kiri 30%** = prev, **Tap kanan 70%** = next, **Tekan & tahan (*press & hold*)** = pause sementara, **Swipe kiri/kanan** di mobile, **Keyboard** (`←`, `→`, `Space`, `Esc`), serta kolom **Kirim pesan cepat ke @epidoey** + tombol love interaktif.

---

## 4. Spesifikasi Teknis & Performa

- **Framework:** React 19 + TypeScript 5/6 + Vite 8 + Tailwind CSS v4 (memanfaatkan stack modern proyek, dibersihkan total dari kode lama).
- **Animasi:** `framer-motion` (spring physics `stiffness: 100, damping: 20`) + `lottie-react` (memutar file Lottie JSON asli dari internet yang di-bundle lokal di `public/lottie/`) + CSS `prefers-reduced-motion`.
- **Aset Lokal Terverifikasi (Zero Broken Links):**
  - `public/avatar.png` (studio portrait Canva Slide 1)
  - `public/evid-candid.jpg` (candid portrait user)
  - `public/EVID_WIJAYA_CV_2026.pdf` (CV asli PDF)
  - `public/projects/*.png` (14 screenshot Playwright proyek live GitHub)
  - `public/logos/*.svg` (logo brand resmi Devicon + Simple Icons)
  - `public/illustrations/*.svg` (ilustrasi unDraw beraksen `#CC5731`)
  - `public/lottie/*.json` (animasi Lottie JSON asli)
- **Hosting & Security Headers:** `vercel.json` dengan SPA rewrite + security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`).
- **Biaya Operasional:** **Rp 0** (100% Vercel Hobby Plan, tanpa backend berbayar).

---

## 5. Kriteria Keberhasilan & Gerbang Verifikasi (Definition of Done)

1. `npm run build` & `tsc -b` lulus tanpa error/warning kritis.
2. Unit test Vitest lulus (verifikasi data faktual ratecard, aturan revisi minor/mayor, daftar proyek, dan logika navigasi IG Story).
3. Audit anti-slop (`unslop-anything/scripts/detect.js` + `anti-slop-guardrails`) bersih dari AI clichés, zero `Inter`, zero purple neon, zero fake metrics.
4. Audit keamanan `docs/security/` (4 dokumen lengkap + zero secret leak + `npm audit` clean).
5. Verifikasi visual Playwright di 3 viewport (`1440×900`, `768×1024`, `375×812`) termasuk menguji mode **IG Story Quick Review**, filter proyek, modal detail, dan tab ratecard dengan zero `console.error` dan zero horizontal overflow.
6. Live production berhasil di-deploy ke **Vercel** dan diverifikasi HTTP 200.

---

## 6. Pembaruan v2.5 — Analisis 3 Video Referensi Drive & Collage Kertas Padat

Berdasarkan analisis penuh 3 video referensi dan deck PDF 14 slide yang diunggah di Google Drive (`ref/`):

1. **Video Referensi 3 (`MotionSites.ai` Dot-Matrix Hero):** Hero potret kini menjalankan **Interactive 2.5D Halftone Dot-Matrix Portrait** (`HalftonePortraitCanvas.tsx`) berbasis HTML5 Canvas yang merespons kursor secara real-time dengan tombol cepat `Dot-Matrix ↔ Foto` serta fallback `prefers-reduced-motion`.
2. **Video Referensi 1 (`nadi.` Scroll Studio Tour + Multi-Step Booking Wizard):**
   - Ditambahkan **Section 03 — Alur Kerja Studio (`#tour`, `StudioTourSection.tsx`)** dengan panel kiri *sticky* dan jalur terracotta beranimasi mengikuti scroll (`01 Brief Jelas` → `05 Tayang & Handover`).
   - Ditambahkan **Multi-Step Booking Wizard (`OrderWizardModal.tsx`)** ber-sidebar gelap untuk menyusun layanan, paket, format video (`A-Roll + B-Roll Animasi` / `Full Animation`), brief, dan tiket order WhatsApp 1-klik.
3. **Video Referensi 2 (`JAWA` Z-Depth Parallax + Layout Padat Minim Ruang Kosong):**
   - Seluruh padding vertikal dirapatkan (`py-10 sm:py-14`) dengan tekstur kertas titik (*editorial dot-paper*) dan pemisah kertas sobek (`TornPaperDivider.tsx`).
   - Area margin diisi stiker **halftone paper cutout asli** dari portofolio Canva Evid (`halftone-rose`, `halftone-hand`, `halftone-camera`, `halftone-megaphone`, `halftone-butterfly`, `halftone-eyes`, `evid-buckethat` + `speech-bubble`, bokeh flares) bergerak parallax via `PaperCollageLayer.tsx`.
   - Ditambahkan **Output Reels, Feed `@starchamps.id` & Dokumentasi Event** nyata di `#works` serta **8 Logo Client & Partner asli** (Slide 13) di `#career`.

