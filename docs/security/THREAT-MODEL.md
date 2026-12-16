# THREAT-MODEL.md — Application Security Risk Assessment

> **Project:** `Eugenewijaya/portofolio`  
> **Version:** `2.0`  
> **Last Updated:** `2026-12-16`  
> **Scope:** Static React/Vite SPA, Bundled Assets (`public/`), WhatsApp/Email Deep-Links, Vercel Edge Hosting

---

## 1. Threat Model Overview

```mermaid
flowchart LR
    U["Visitor / Browser"] -->|HTTPS + HSTS| EDGE["Vercel Edge Network + Security Headers"]
    EDGE -->|Static SPA + Local Assets| FE["React 19 + TypeScript Client"]
    FE -->|Google Fonts CSS/WOFF2| GF["fonts.googleapis.com / fonts.gstatic.com"]
    FE -->|Encoded Redirect| EXT["WhatsApp / GitHub / LinkedIn / Live Demos"]
```

---

## 2. System Context

- **Critical Assets:**
  - Reputasi brand & integritas tampilan portofolio Evid Wijaya (`@epidoey`).
  - Integritas data kontak (nomor WhatsApp & email asli, tidak dibajak oleh injeksi skrip).
  - File CV asli (`public/EVID_WIJAYA_CV_2026.pdf`).
- **Trust Boundaries:**
  - Browser pengunjung (untrusted input pada form quick-brief) ↔ Konstruksi tautan `wa.me` / `mailto:`.
  - Aset SVG/JSON pihak ketiga yang diunduh saat build ↔ Folder `public/` (disanitasi/dirender aman via `<img>` atau parser JSON Lottie).
- **Entry Points:**
  - Route publik SPA (`/`)
  - Input form Quick Brief (nama, layanan, detail singkat)
  - Query/hash URL browser

---

## 3. Threat & Risk Assessment Matrix

| Threat | Attack Vector | Impact | Risk | Mitigation |
|---|---|---|---|---|
| **DOM XSS / Script Injection via SVG** | File SVG eksternal mengandung tag `<script>` atau `onload` jika di-inline mentah | High | **HIGH** | Seluruh ilustrasi unDraw & logo Devicon/Simple Icons dirender lewat elemen `<img src="...">` (isolasi dokumen browser, skrip dalam SVG tidak dieksekusi) + verifikasi tanpa `<script>` saat unduh + header `CSP script-src 'self'`. |
| **Clickjacking / UI Redressing** | Situs disematkan dalam `<iframe>` berbahaya untuk menipu klik tombol WhatsApp/CV | Medium | **MEDIUM** | Header `X-Frame-Options: DENY` dan `Content-Security-Policy: frame-ancestors 'none'` pada `vercel.json`. |
| **Reverse Tabnabbing** | Tautan demo proyek atau sosial media eksternal mengubah `window.opener` | Low–Medium | **LOW** | Wajib `rel="noopener noreferrer"` pada seluruh tautan `target="_blank"`. |
| **Secret Leakage to Client Bundle** | Token deploy (`VERCEL_TOKEN`) atau kunci lain ikut terbawa ke repo atau `.env` publik | High | **CRITICAL** | Tidak menyimpan token di repo; `.gitignore` memblokir `.env*`; verifikasi grep secret sebelum commit. |
| **Malicious Link / Oversized Brief Payload** | Input form brief sangat panjang atau karakter kontrol merusak URL WhatsApp | Low | **LOW** | Validasi panjang maksimum (`maxLength`), trimming, dan `encodeURIComponent()` teruji di Vitest. |
| **Supply-Chain / Vulnerable npm Packages** | Dependensi front-end rentan | Medium | **MEDIUM** | Dependensi minimal, lockfile terkunci, `npm audit --omit=dev` sebelum rilis. |
