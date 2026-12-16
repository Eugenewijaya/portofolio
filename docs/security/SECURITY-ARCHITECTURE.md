# SECURITY-ARCHITECTURE.md

> **Project:** `Eugenewijaya/portofolio`  
> **Version:** `2.0`  
> **Last Updated:** `2026-12-16`

---

## 1. Architecture Summary

Aplikasi dibangun sebagai **100% Static Single-Page Application (Vite + React 19 + TypeScript)** yang di-hosting di **Vercel Edge Network** tanpa backend, tanpa database tulis, dan tanpa penyimpanan sesi sensitif.

```mermaid
flowchart TB
    subgraph Client["Visitor Browser"]
        UI["React 19 SPA (Zero dangerouslySetInnerHTML)"]
        LOTTIE["lottie-react (Local JSON only)"]
        IMG["Local <img> Assets (Screenshots, unDraw SVG, Logos)"]
    end

    subgraph Edge["Vercel Edge Layer"]
        HDR["Security Headers (CSP, HSTS, X-Frame-Options, nosniff)"]
        CDN["Immutable Static Assets (/assets, /projects, /logos, /illustrations, /lottie)"]
    end

    UI --> HDR --> CDN
```

---

## 2. Layered Security Controls

1. **Frontend Rendering Security:**
   - React JSX auto-escaping di seluruh komponen; zero `dangerouslySetInnerHTML`.
   - Seluruh aset ilustrasi `.svg` (unDraw, Devicon, Simple Icons) dimuat via `<img src="..." />` sehingga browser memblokir eksekusi skrip di dalam SVG secara native.
   - Animasi Lottie dimuat dari file JSON terverifikasi lokal di `public/lottie/` (bukan URL eksternal tak terkendali).
2. **Edge Security Headers (`vercel.json`):**
   - `Content-Security-Policy` ketat (`default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`).
   - `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
3. **External Navigation Safety:**
   - Helper terpusat `buildWhatsAppUrl()` memvalidasi panjang pesan dan menyandikan seluruh parameter dengan `encodeURIComponent()`.
   - Seluruh tautan eksternal (`GitHub`, `LinkedIn`, `Instagram`, `Canva`, `Live Demo`) menggunakan `target="_blank" rel="noopener noreferrer"`.
4. **Build & Deployment Hygiene:**
   - `.gitignore` mengecualikan `.env*`, `node_modules`, `dist`, dan `.vercel`.
   - Tidak ada variabel `VITE_*` berisi kredensial.
   - Verifikasi otomatis: `tsc -b`, `vitest run`, `vite build`, `npm audit --omit=dev`, dan Playwright smoke test.
