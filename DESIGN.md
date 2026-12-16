# Design System: Evid Wijaya (`@epidoey`) — Editorial Dev × AI Motion Studio

> **Sumber Visual:** Sintesis Canva Portfolio PDF 14 Slide (`CyGrotesk-WideBold` + `HelveticaWorld`) × Video 1 (`@reedcode.id` `nadi.`) × Video 2 (`@aaksanurirwan` `JAWA`) × Video 3 (`MotionSites.ai` Dot-Matrix Hero)  
> **Standar Craft:** `stitch-skills` (`taste-design`) + `anti-slop-guardrails` + `animation-motion-skills` (`motion-design`)

---

## 1. Visual Theme & Atmosphere

Antarmuka **editorial zine padat yang hangat, taktil, dan penuh dimensi** — memadukan atmosfer gelap *deep ocean teal* + *film grain* + bokeh terracotta & stiker **halftone paper cutout asli** dari portofolio Canva Evid dengan keterbacaan kertas cetak *warm studio paper* (`nadi.`), kedalaman parallax & bento padat (`JAWA`), dan potret partikel *halftone dot-matrix* interaktif (`MotionSites.ai`).

- **Density:** `7.5/10` — *Dense Editorial Magazine*. Padding vertikal dirapatkan (`py-10 sm:py-14`), minim ruang kosong, tekstur titik kertas halus pada permukaan terang, pemisah kertas sobek (`TornPaperDivider`), serta stiker halftone cutout di margin luar.
- **Variance:** `9/10` — *Asymmetric Editorial Rhythm*. Hero dot-matrix + IG highlights → 2-track Dual Craft → Sticky Scroll Studio Tour (`01–05`) → Dark Bento 14 Live Apps + Reels/Event Proof → Ratecard + Minor/Major Guide + Multi-Step Booking Wizard → Career + 8 Real Partner Logos + Bucket-Hat Collage → Work With Me.
- **Motion:** `8/10` — *Reference-Matched Choreography*. 2.5D interactive halftone dot-matrix canvas (Video 3), scroll-drawn sticky terracotta route + 4-step booking wizard (Video 1), multi-layer scroll parallax paper cutouts (Video 2), Lottie JSON asli, dan 60fps IG Story Mode.

---

## 2. Color Palette & Functional Roles

Disiplin warna **60 / 30 / 10** dengan **1 warna aksen utama** (`Burnt Terracotta #CC5731`) — terkalibrasi langsung dari Canva Portfolio Evid dan bebas dari klise neon ungu/cyberpunk.

| Descriptive Name | Hex / Value | Functional Role |
|---|---|---|
| **Deep Ocean Teal** | `#071E2B` | Permukaan latar utama untuk Hero, Selected Works, dan Contact (selaras dengan 14 slide Canva & atmosfer gelap `JAWA`). |
| **Abyssal Slate Teal** | `#0E2F40` | Permukaan kontainer/kartu di atas latar gelap, hover state, dan panel metadata (juga menggemakan `#1F4B5E` pada Slide 13 Canva). |
| **Warm Editorial Cream** | `#F6F2EB` | Permukaan latar terang untuk section Dual Role, Ratecard, dan Karir (selaras dengan kehangatan `nadi.` `#F7F3EE`). |
| **Pure Studio Paper** | `#FFFFFF` | Kartu harga, kartu perbandingan revisi, dan panel konten kontras tinggi di atas latar cream (selaras dengan kartu putih Slide 3, 4, 10 Canva). |
| **Burnt Terracotta** | `#CC5731` | **Aksen tunggal utama** (exact hex dari pil `#CC5731` Canva Evid): tombol CTA primer, indikator progres chapter dock, badge best value, highlight angka kunci. Saturasi terkendali (< 75%). |
| **Terracotta Deep** | `#B04422` | State hover/active tombol aksen primer. |
| **Warm Amber Bokeh** | `#E59856` | Cahaya latar *ambient bokeh* super halus pada pojok seksi gelap (opacity ≤ 0.22, non-neon). |
| **Charcoal Ink** | `#131A20` | Teks utama pada permukaan terang (menghindari `#000000` murni). Rasio kontras > 14:1 terhadap `#F6F2EB`. |
| **Muted Slate** | `#52606A` | Subcopy, deskripsi singkat, dan label sekunder pada permukaan terang (rasio kontras ≥ 5.2:1). |
| **Warm Ivory** | `#F7F4EE` | Teks utama dan garis arsitektural `1px` pada permukaan gelap. |
| **Seafoam Mist** | `#A3BBC6` | Teks sekunder dan metadata pada permukaan gelap. |

### Warna Terlarang
- Gradien neon ungu/violet/magenta ala template AI generik.
- Hitam murni `#000000` untuk latar belakang halaman.
- Glow bayangan neon luar (`box-shadow: 0 0 24px cyan/purple`).

---

## 3. Typography Rules (Selaras dengan Canva Portfolio Evid)

Mengadaptasi karakter huruf **extended bold geometric sans** (`Horizon` / `YAFdJqDa7Hs_0`) dan **neo-grotesque bersih** (`YAFcfuZZeUg_0`) dari `evid-wijaya-portofolio.my.canva.site`:

- **Display & Headings:** **`Unbounded`** (fallback: `'Syne'`, sans-serif)
  - Weight: `700`–`800`
  - Tracking: `-0.03em` (*track-tight*), Line-height: `0.98`–`1.08`
  - Skala fluid: `clamp(2.2rem, 5.4vw, 4.75rem)` untuk Hero `EVID WIJAYA`, `clamp(1.75rem, 3.6vw, 3rem)` untuk judul section.
- **Body, Navigation & Buttons:** **`Plus Jakarta Sans`** (fallback: system-ui, sans-serif)
  - Weight: `400`–`700`
  - Line-height: `1.6` untuk deskripsi ringkas (maksimal 2–3 baris, `max-width: 58ch`).
  - **Tanpa `Inter`:** `Inter` dilarang digunakan.
- **Numbers, Pricing & Story Indexes:** **`JetBrains Mono`** (monospace)
  - Wajib `font-variant-numeric: tabular-nums` untuk harga `Rp 1.600.000`, `Rp 500.000`, nomor indeks `01 / 14`, dan progres slide IG Story.
- **CJK Identity Accent:** **`Noto Sans SC`** khusus untuk penulisan nama Mandarin `黄玉金` pada Hero & Story Slide 1.

---

## 4. Component Stylings

- **Buttons:** Bentuk pill/rounded-xl (`14px`–`9999px`), permukaan datar tajam tanpa neon glow. Primary: fill `#CC5731` teks `#FFFFFF`, tactile active `scale(0.98)`. Secondary: outline `1.5px` kontras tinggi. Touch target minimum `44px`.
- **Editorial Hairline & Arrows:** Garis horizontal tipis `1px` dengan label `@EPIDOEY` dan ikon panah geometris (`↘`, `↗`) terinspirasi langsung dari Slide 1 & 13 Canva.
- **Instagram Story Highlights Ring:** Avatar bundar `64px`–`72px` dengan cincin gradien hangat (`#E59856` → `#CC5731` → `#9E341D`) yang berdenyut halus saat di-hover dan langsung membuka modal IG Story pada slide terkait.
- **Instagram Story Modal Viewer:**
  - Bingkai vertikal `aspect-[9/16]` (`max-h-[90dvh]`) di tengah viewport desktop dengan preview buram slide tetangga; fullscreen `100dvh` di mobile.
  - Bar progres tersegmentasi 8 bagian di atas, header `@epidoey`, kontrol Pause/Play/Close, tap zone kiri 30% / kanan 70%, hold-to-pause, swipe horizontal, dan bar balas pesan cepat ke WhatsApp.
- **Floating Chapter Dock (`nadi.` inspired):** Kapsul horizontal mengambang di bawah layar (`backdrop-blur-md`) berisi 6 tab bernomor (`01`–`06`) dengan garis aktif `#CC5731`.
- **Project Cards:** Rasio gambar `16:10` berisi screenshot Playwright asli dengan zoom lembut (`scale(1.03)`) saat hover — tidak ada teks yang menimpa wajah/konten penting tanpa scrim kontras terukur.

---

## 5. Responsive & Motion Rules

- **Viewports Wajib Uji:** `375px` (mobile), `768px` (tablet), `1440px` (desktop). Zero horizontal scroll (`overflow-x: clip`).
- **Full-height:** Menggunakan `min-h-[100dvh]` (bukan `h-screen`).
- **Hardware Acceleration:** Hanya menganimasikan `transform` dan `opacity`.
- **Reduced Motion:** Menghormati `@media (prefers-reduced-motion: reduce)` untuk Framer Motion, Lottie, dan auto-advance opsional.

---

## 6. Anti-Patterns (Strictly Banned)

- Tidak ada emoji sebagai pengganti ikon UI.
- Tidak ada font `Inter` atau serif generik.
- Tidak ada metrik palsu (`99.9% uptime`, `100+ clients` fiktif). Hanya angka yang terverifikasi di CV/Canva/GitHub (`200+` desain Star Champs, `+200%` growth `@starchamp.id`, `IPK 3.88`, `464 jam` Bangkit Academy, `100+` peserta Seminar, `14+` proyek live).
- Tidak ada elemen SVG ilustrasi kasar buatan sendiri; seluruh ilustrasi & logo bersumber dari pustaka resmi (Simple Icons, Devicon, unDraw, Lottie JSON).
- Tidak ada teks klise AI (*"Elevate"*, *"Seamless"*, *"Next-Gen"*, *"In today's fast-paced digital world"*).
- Tidak ada indikator *"Scroll to explore"* atau panah memantul klise.
