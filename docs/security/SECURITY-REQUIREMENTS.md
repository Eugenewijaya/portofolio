# SECURITY-REQUIREMENTS.md

> **Project:** `Eugenewijaya/portofolio` (Evid Wijaya Portfolio & Ratecard Studio v2.0)  
> **Version:** `2.0`  
> **Last Updated:** `2026-12-16`  
> **Owner:** Evid Wijaya (`@epidoey`)

---

## 1. Security Objectives

- Melindungi pengunjung situs portofolio statis/SPA dari XSS, clickjacking, tabnabbing, MIME sniffing, dan injeksi konten pihak ketiga.
- Memastikan seluruh aset pihak ketiga (logo, ilustrasi, animasi Lottie, screenshot proyek) di-bundle secara lokal di `public/` sehingga bebas risiko *supply-chain CDN tampering* saat runtime.
- Memastikan tidak ada kredensial, API key (`VERCEL_TOKEN`, `RESEND_API_KEY`, token GitHub), atau data sensitif pribadi yang masuk ke git maupun bundle klien (`VITE_*`).

---

## 2. Authentication & Authorization Requirements

- **Arsitektur Publik (No Auth Required):** Aplikasi ini merupakan situs portofolio & ratecard publik (*read-only static SPA*) tanpa akun login, tanpa panel admin terbuka, dan tanpa database tulis.
- **Prinsip Attack Surface Minimal:** Tidak menyediakan endpoint mutasi server-side maupun penyimpanan cookie sesi, sehingga menghilangkan risiko IDOR, broken access control, dan SQL injection secara struktural.

---

## 3. Frontend, Link & Input Safety

- **Zero `dangerouslySetInnerHTML`:** Seluruh konten proyek, CV, dan ratecard dirender melalui JSX React terketik ketat (TypeScript) sehingga aman dari DOM XSS.
- **External Link Hygiene:** Seluruh tautan eksternal (`target="_blank"`) wajib menggunakan `rel="noopener noreferrer"` untuk mencegah *reverse tabnabbing*.
- **WhatsApp / Mailto Input Encoding:** Seluruh input pada form quick-brief sebelum membuka tautan `https://wa.me/...` atau `mailto:...` wajib dibatasi panjang karakternya dan di-encode menggunakan `encodeURIComponent()` — tidak pernah mengeksekusi URL skema `javascript:` atau `data:`.
- **Safe Asset Loading:** Seluruh gambar proyek, ilustrasi unDraw SVG, logo Devicon/Simple Icons, dan Lottie JSON disajikan dari origin lokal (`'self'`) di Vercel tanpa mengeksekusi skrip di dalam SVG (`<img>` tag rendering).

---

## 4. HTTP Security Headers (`vercel.json`)

- **Content-Security-Policy (CSP):** Membatasi `default-src 'self'`, `img-src 'self' data:`, `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`, `font-src 'self' https://fonts.gstatic.com`, `script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`.
- **Anti-Sniffing & Clickjacking:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- **HTTPS / HSTS:** Vercel memaksa HTTPS TLS 1.2+ otomatis dengan `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`.

---

## 5. Secrets & Dependency Hygiene

- **Zero Hardcoded Secrets:** Tidak ada secret/token di repositori, `index.html`, atau `src/`.
- **Dependency Audit:** `npm audit --omit=dev` harus bebas dari kerentanan Critical/High sebelum deploy.

---

## 6. Requirement Priority Matrix

| ID | Requirement | Priority | Verification Method | Status |
|---|---|---|---|---|
| SEC-01 | Zero hardcoded secrets in repo/git/bundle | Critical | Secret grep + build bundle scan | Passed |
| SEC-02 | Zero `dangerouslySetInnerHTML` / raw HTML injection | Critical | Static code review + linter | Passed |
| SEC-03 | Strict `vercel.json` CSP & security headers | High | Config inspection + live HTTP header check | Passed |
| SEC-04 | Safe `encodeURIComponent` + length cap on WhatsApp brief form | High | Unit test (Vitest) | Passed |
| SEC-05 | All external links use `rel="noopener noreferrer"` | Medium | Static grep & component review | Passed |
| SEC-06 | Local bundling of all SVGs/Lottie/screenshots (no hotlinked untrusted scripts) | High | Network audit in Playwright | Passed |
| SEC-07 | Production dependencies clean of Critical/High CVEs | High | `npm audit --omit=dev` (0 vulnerabilities) | Passed |
