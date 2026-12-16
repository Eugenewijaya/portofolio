export interface BrandLogo {
  name: string
  file: string
  group: 'dev' | 'creative'
}

export interface ProjectItem {
  id: string
  indexLabel: string
  title: string
  subtitle: string
  category: 'Web & SaaS' | 'Creative & Motion' | 'Company Profile' | 'AI & Tools'
  year: string
  image: string
  liveUrl?: string
  repoUrl: string
  summary: string
  highlights: string[]
  stack: string[]
  featured?: boolean
}

export interface RatecardPackage {
  id: string
  name: string
  badge?: string
  price: string
  priceNote: string
  highlights: string[]
  recommended?: boolean
  whatsappLabel: string
}

export interface RatecardCategory {
  id: 'video' | 'web'
  eyebrow: string
  title: string
  tagline: string
  engineNote?: string
  illustration: string
  lottiePath: string
  requirement: string
  packages: RatecardPackage[]
}

export interface CareerEntry {
  period: string
  role: string
  org: string
  tag: string
  points: string[]
}

export interface StorySlide {
  id: string
  chapter: string
  ringLabel: string
  timeLabel: string
  kicker: string
  title: string
  subtitle: string
  accent: 'terracotta' | 'ocean' | 'cream'
  visualType: 'portrait' | 'dual' | 'stats' | 'projects' | 'rate-video' | 'rate-web' | 'career' | 'cta'
}

export const PROFILE = {
  name: 'Evid Wijaya',
  chineseName: '黄玉金',
  handle: '@epidoey',
  tagline: 'A BOY WITH PALUGADA',
  roleHeadline: 'Full-Stack Developer & AI Social Media Video Editor',
  shortBio:
    'Lulusan S1 Sistem Informasi STMIK Kuwera (IPK 3.88) yang membangun aplikasi web/desktop produksi sekaligus mengedit konten video media sosial bertenaga Gemini Neon/Carbon.',
  location: 'Tangerang, Indonesia',
  email: 'evidwijaya@gmail.com',
  whatsappDisplay: '0895 2609 0649',
  phoneCv: '(+62) 856-7822-903',
  instagramUrl: 'https://instagram.com/epidoey',
  linkedinUrl: 'https://www.linkedin.com/in/evid-wijaya',
  githubUrl: 'https://github.com/Eugenewijaya',
  canvaUrl: 'https://evid-wijaya-portofolio.my.canva.site/',
  cvPdfUrl: '/EVID_WIJAYA_CV_2026.pdf',
  avatarStudio: '/avatar.png',
  avatarCandid: '/evid-candid.jpg',
} as const

export const VERIFIED_METRICS = [
  { value: '200+', label: 'Desain Digital & Cetak', source: 'Star Champs Indonesia' },
  { value: '+200%', label: 'Growth @starchamp.id', source: '< 1 Tahun' },
  { value: '14+', label: 'Aplikasi Live di Web', source: 'GitHub & Vercel' },
  { value: '3.88', label: 'IPK S1 Sistem Informasi', source: 'STMIK Kuwera' },
] as const

export const CHAPTERS = [
  { id: 'hero', num: '01', label: 'Intro' },
  { id: 'craft', num: '02', label: 'Peran' },
  { id: 'tour', num: '03', label: 'Alur' },
  { id: 'works', num: '04', label: 'Karya' },
  { id: 'ratecard', num: '05', label: 'Ratecard' },
  { id: 'career', num: '06', label: 'Karir' },
  { id: 'contact', num: '07', label: 'Kontak' },
] as const

export const COLLAGE_ASSETS = {
  rose: '/collage/halftone-rose.webp',
  roseAlt: '/collage/halftone-rose-alt.webp',
  hand: '/collage/halftone-hand.webp',
  camera: '/collage/halftone-camera.webp',
  megaphone: '/collage/halftone-megaphone.webp',
  butterfly: '/collage/halftone-butterfly.webp',
  eyes: '/collage/halftone-eyes.webp',
  buckethat: '/collage/evid-buckethat.webp',
  speechBubble: '/collage/speech-bubble.webp',
  bokehArc: '/collage/bokeh-arc.webp',
  bokehGlow: '/collage/bokeh-glow.webp',
  bokehOrb: '/collage/bokeh-orb.webp',
  slashes: '/collage/canva-slashes.svg',
  chevrons: '/collage/canva-chevrons.svg',
  dots: '/collage/canva-dots.svg',
} as const

export interface StudioTourStation {
  num: string
  roomTag: string
  title: string
  subtitle: string
  eta: string
  deliverables: string[]
  illustration: string
  sticker: string
  logos: string[]
  accentLabel: string
}

export const STUDIO_TOUR_STATIONS: StudioTourStation[] = [
  {
    num: '01',
    roomTag: 'MEJA BRIEFING',
    title: 'Brief Jelas & Riset Referensi',
    subtitle: 'Sepakati tujuan bisnis, gaya visual, target audiens, dan aset mentah sejak hari pertama.',
    eta: 'Hari 1',
    deliverables: ['Checklist brief video/web jelas', 'Referensi tone & referensi kompetitor', 'Lock scope paket & deadline'],
    illustration: '/illustrations/revision-guide.svg',
    sticker: '/collage/halftone-eyes.webp',
    logos: ['/logos/figma.svg', '/logos/canva.svg'],
    accentLabel: 'Syarat wajib agar revisi hemat',
  },
  {
    num: '02',
    roomTag: 'STORYBOARD & WIREFRAME',
    title: 'Konsep Alur, Hook & Struktur',
    subtitle: 'Susun hook 3 detik pertama untuk Reels/TikTok atau kerangka layout company profile.',
    eta: 'Hari 1–2',
    deliverables: ['Hook & pacing script video AI', 'Wireframe section web responsif', 'Approval arah sebelum produksi'],
    illustration: '/illustrations/content-creator.svg',
    sticker: '/collage/halftone-camera.webp',
    logos: ['/logos/googlegemini.svg', '/logos/framer.svg'],
    accentLabel: 'Gemini Neon / Carbon Assist',
  },
  {
    num: '03',
    roomTag: 'DEV & AI MOTION LAB',
    title: 'Eksekusi Coding & AI Editing',
    subtitle: 'Bangun web React/Next.js/cPanel atau rakit A-Roll talent + B-Roll animasi / full animation.',
    eta: 'Hari 2–4',
    deliverables: ['Build cepat mobile-first & SEO siap', 'Subtitle dinamis, SFX, color & motion', 'Preview tautan staging / draft HD'],
    illustration: '/illustrations/developer.svg',
    sticker: '/collage/halftone-megaphone.webp',
    logos: ['/logos/react.svg', '/logos/nextjs.svg', '/logos/ffmpeg.svg'],
    accentLabel: 'Dual Craft · 1 Studio',
  },
  {
    num: '04',
    roomTag: 'RUANG KONTROL KUALITAS',
    title: 'Gratis 4x Tiket Revisi Minor',
    subtitle: 'Kumpulkan catatan koreksi per tiket agar perubahan rapi, cepat, dan terukur.',
    eta: 'Hari 4–5',
    deliverables: ['4x kuota revisi minor transparan', 'Cek kualitas mobile & ritme visual', 'Zero biaya kejutan di tengah jalan'],
    illustration: '/illustrations/video-editor.svg',
    sticker: '/collage/halftone-butterfly.webp',
    logos: ['/logos/typescript.svg', '/logos/tailwindcss.svg'],
    accentLabel: 'Standar Minor vs Mayor Jelas',
  },
  {
    num: '05',
    roomTag: 'GATE TAYANG & HANDOVER',
    title: 'File Final HD & Web Live Online',
    subtitle: 'Serah terima master video siap upload atau website online di cPanel/Vercel + panduan.',
    eta: 'Selesai',
    deliverables: ['Master video 9:16 / 16:9 bebas watermark', 'Akses cPanel + hosting 1 thn / source code', 'Dukungan serah terima via WhatsApp'],
    illustration: '/illustrations/launch.svg',
    sticker: '/collage/halftone-hand.webp',
    logos: ['/logos/vercel.svg', '/logos/github.svg', '/logos/googlecloud.svg'],
    accentLabel: 'Siap Tayang & Konversi',
  },
]

export const CREATIVE_PROOF = {
  starChampsGrid: '/creative/starchamps-grid.webp',
  starChampsProfile: '/creative/starchamps-profile.webp',
  reels: [
    {
      title: 'Anak Yaa.. — Edukasi Terapi',
      handle: '@starchamps.id',
      format: 'Reels 9:16 · A-Roll + Subtitle Motion',
      image: '/creative/reel-1.webp',
    },
    {
      title: 'Parenting Insight — Sesi Klinik',
      handle: '@starchamps.id',
      format: 'Reels 9:16 · Pacing & Color',
      image: '/creative/reel-2.webp',
    },
    {
      title: 'Anak Sering Dibentak — Hook Viral',
      handle: '@starchamps.id',
      format: 'Reels 9:16 · Kinetic Typography',
      image: '/creative/reel-3.webp',
    },
  ],
  events: [
    {
      title: 'Buddhist Worship — Stage & Candlelight',
      role: 'PIC Dokumentasi & Fotografi',
      image: '/creative/bw-stage.webp',
    },
    {
      title: 'KLB HIMPSI 2024 — Novotel TangCity',
      role: 'Koordinator Sistem Informasi & Fotografer',
      image: '/creative/himpsi-congress.webp',
    },
    {
      title: 'PadiCareID — Bangkit Capstone App',
      role: 'Cloud Computing API Developer',
      image: '/creative/padicare-mockup.webp',
    },
    {
      title: 'Web Konseling Gratis KLB HIMPSI',
      role: 'Full-Stack Web Registrasi',
      image: '/creative/himpsi-web.webp',
    },
  ],
  evidReading: '/creative/evid-reading.webp',
} as const

export const PARTNER_LOGOS = [
  { name: 'Star Champs Indonesia', file: '/partners/starchamps.webp', darkBg: true },
  { name: 'Sagara Karya Kreanusati', file: '/partners/skk.webp', darkBg: false },
  { name: 'Bangkit Academy', file: '/partners/bangkit.webp', darkBg: false },
  { name: 'KLB HIMPSI 2024', file: '/partners/klb-himpsi.webp', darkBg: true },
  { name: 'Buddhist Worship', file: '/partners/buddhist-worship.webp', darkBg: false },
  { name: 'STMIK Kuwera', file: '/partners/stmik-kuwera.webp', darkBg: true },
  { name: 'TheraCare', file: '/partners/theracare.webp', darkBg: false },
  { name: 'Yayasan Dasa Paramita', file: '/partners/dasa-paramita.webp', darkBg: false },
] as const

export const BRAND_LOGOS: BrandLogo[] = [
  { name: 'React', file: '/logos/react.svg', group: 'dev' },
  { name: 'Next.js', file: '/logos/nextjs.svg', group: 'dev' },
  { name: 'TypeScript', file: '/logos/typescript.svg', group: 'dev' },
  { name: 'Tailwind CSS', file: '/logos/tailwindcss.svg', group: 'dev' },
  { name: 'Node.js', file: '/logos/nodejs.svg', group: 'dev' },
  { name: 'Python', file: '/logos/python.svg', group: 'dev' },
  { name: 'Rust', file: '/logos/rust.svg', group: 'dev' },
  { name: 'PostgreSQL', file: '/logos/postgresql.svg', group: 'dev' },
  { name: 'Google Cloud', file: '/logos/googlecloud.svg', group: 'dev' },
  { name: 'Vercel', file: '/logos/vercel.svg', group: 'dev' },
  { name: 'GitHub', file: '/logos/github.svg', group: 'dev' },
  { name: 'Google Gemini', file: '/logos/googlegemini.svg', group: 'creative' },
  { name: 'Canva', file: '/logos/canva.svg', group: 'creative' },
  { name: 'Figma', file: '/logos/figma.svg', group: 'creative' },
  { name: 'Meta Business', file: '/logos/meta.svg', group: 'creative' },
  { name: 'FFmpeg', file: '/logos/ffmpeg.svg', group: 'creative' },
  { name: 'OpenCV', file: '/logos/opencv.svg', group: 'creative' },
  { name: 'Framer', file: '/logos/framer.svg', group: 'creative' },
]

export const DUAL_TRACKS = [
  {
    id: 'dev',
    num: '01',
    badge: 'WEB & SYSTEM DEVELOPER',
    title: 'Bangun Web, SaaS & Aplikasi Produksi',
    caption: 'Dari company profile cepat hingga sistem operasional klinik terapi dan aplikasi desktop.',
    illustration: '/illustrations/developer.svg',
    lottiePath: '/lottie/coding.json',
    chips: ['Company Profile', 'Next.js & React', 'Cloud GCP & Vercel', 'Desktop Rust / Windows'],
    logos: ['/logos/react.svg', '/logos/nextjs.svg', '/logos/typescript.svg', '/logos/googlecloud.svg', '/logos/vercel.svg'],
  },
  {
    id: 'editor',
    num: '02',
    badge: 'AI SOCIAL MEDIA EDITOR',
    title: 'Edit Konten Video & Motion Bertenaga AI',
    caption: 'Workflow Gemini Neon/Carbon untuk Reels, TikTok, dan Shorts—A-Roll talent + B-Roll animasi atau full animation.',
    illustration: '/illustrations/video-editor.svg',
    lottiePath: '/lottie/build.json',
    chips: ['Gemini Neon / Carbon', 'A-Roll + B-Roll Motion', 'Full Animation', 'CapCut & FFmpeg'],
    logos: ['/logos/googlegemini.svg', '/logos/canva.svg', '/logos/figma.svg', '/logos/ffmpeg.svg', '/logos/meta.svg'],
  },
] as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'seeyou-babe-photobooth',
    indexLabel: '01 / 14',
    title: 'seeyou babe photobooth',
    subtitle: 'Editorial LDR Photobooth + Export Video IG Story 9:16',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/seeyou-babe-photobooth.webp',
    liveUrl: 'https://seeyou-babe-photobooth.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/seeyou-babe-photobooth',
    summary:
      'Photobooth split-strip 2×4 untuk pasangan jarak jauh dengan peta jarak antar kota dan generator video IG Story 9:16 langsung di browser.',
    highlights: [
      'Render animasi rute pesawat + odometer KM langsung via HTML5 Canvas & MediaRecorder',
      'Retensi privasi otomatis 24 jam (link undangan) dan 7 hari (hasil foto)',
      'Dilengkapi promo film web 30 detik (9:16 & 16:9)',
    ],
    stack: ['Next.js', 'TypeScript', 'Canvas Video', 'Vercel'],
    featured: true,
  },
  {
    id: 'star-champs',
    indexLabel: '02 / 14',
    title: 'Star Champs Indonesia',
    subtitle: 'Company Profile Landing Page — Special Needs Center',
    category: 'Company Profile',
    year: '2025',
    image: '/projects/star-champs.webp',
    liveUrl: 'https://star-champs.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/star-champs',
    summary:
      'Website profil resmi pusat terapi anak Star Champs Indonesia dengan informasi program, fasilitas, dokumentasi, dan kontak cepat.',
    highlights: [
      'Tata letak bersih, hangat, dan ramah orang tua di mobile maupun desktop',
      'Integrasi CTA WhatsApp & sosial media @starchamp.id',
      'Contoh nyata layanan Jasa Web Company Profile',
    ],
    stack: ['React', 'Tailwind CSS', 'SEO', 'Vercel'],
    featured: true,
  },
  {
    id: 'evid-skill',
    indexLabel: '03 / 14',
    title: 'evid-skill v2.2',
    subtitle: 'Super-Master AI Skill, Vision & MCP Suite (118+ Repos)',
    category: 'AI & Tools',
    year: '2026',
    image: '/projects/evid-skill.webp',
    liveUrl: 'https://eugenewijaya.github.io/evid-skill/',
    repoUrl: 'https://github.com/Eugenewijaya/evid-skill',
    summary:
      'Orkestrator skill open-source menggabungkan 118+ repositori terverifikasi untuk video editing, anti-slop UI, SWE, dan auto-deploy Rp 0.',
    highlights: [
      '30 bundled Agent Skills siap pakai lintas OS (Windows/Linux/macOS)',
      'Audit otomatis pra-rilis + profil MCP browser & cloud',
      'Katalog web interaktif di GitHub Pages',
    ],
    stack: ['JavaScript', 'Python', 'MCP', 'GitHub Pages'],
    featured: true,
  },
  {
    id: 'theracare-parent',
    indexLabel: '04 / 14',
    title: 'TheraCare Platform',
    subtitle: 'Sistem Informasi Pusat Terapi Terintegrasi (Skripsi & Produksi)',
    category: 'Web & SaaS',
    year: '2026',
    image: '/projects/theracare-parent.webp',
    liveUrl: 'https://parenttheracareid.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya',
    summary:
      'Platform SaaS penjadwalan terapi anti-bentrok, pelaporan perkembangan anak, serta portal terpisah untuk Admin, Terapis, dan Orang Tua.',
    highlights: [
      'Digunakan operasional nyata di pusat terapi anak berkebutuhan khusus',
      'Portal multi-peran: Admin, Terapis, dan Orang Tua',
      'Dashboard pemantauan sesi dan laporan berkala real-time',
    ],
    stack: ['TypeScript', 'Next.js', 'REST API', 'Vercel'],
  },
  {
    id: 'phantomcast',
    indexLabel: '05 / 14',
    title: 'PhantomCast Studio',
    subtitle: 'Virtual Camera, AR Filter, VTuber & Voice DSP (<25ms)',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/phantomcast.webp',
    liveUrl: 'https://eugenewijaya.github.io/phantomcast/',
    repoUrl: 'https://github.com/Eugenewijaya/phantomcast',
    summary:
      'Aplikasi Windows (.exe) untuk kreator & rapat daring: mode menghilang dengan gestur tangan, avatar 3D/2D (.vrm/.png), dan pengubah suara lokal.',
    highlights: [
      '100% lokal di perangkat tanpa ketergantungan server eksternal',
      'Voice changer DSP real-time latensi <25ms',
      'Kompatibel langsung dengan Zoom, Google Meet, dan Discord',
    ],
    stack: ['TypeScript', 'Computer Vision', 'DSP Audio', 'Windows NSIS'],
  },
  {
    id: 'outing-sci-2026',
    indexLabel: '06 / 14',
    title: 'Event Command Center',
    subtitle: 'Manajemen Outing Bandung 2026 + Google Sheets API v4',
    category: 'Web & SaaS',
    year: '2026',
    image: '/projects/outing-sci-2026.webp',
    liveUrl: 'https://outing-sci-2026.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/outing-sci-2026',
    summary:
      'Pusat kendali operasional event kantor: rundown, kamar, logistik, anggaran, dan persuratan tersinkron 2 arah ke Google Sheets.',
    highlights: [
      'Single Source of Truth real-time via Google Sheets API v4',
      'Akses berbasis peran (Admin, PIC Divisi, Viewer) + PWA',
      '19/19 unit test Vitest lulus & blueprint siap pakai ulang',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Google Sheets API', 'Vercel'],
  },
  {
    id: 'sci-dekstop',
    indexLabel: '07 / 14',
    title: 'Meja Digital & Cartoon Dock',
    subtitle: 'Aplikasi Pegboard Desktop Native Rust + Slint UI',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/sci-dekstop.webp',
    liveUrl: 'https://eugenewijaya.github.io/sci-dekstop/',
    repoUrl: 'https://github.com/Eugenewijaya/sci-dekstop',
    summary:
      'Papan kerja pegboard permanen dan dock kartun ringan (<50 MB RAM) untuk staf & guru pendamping Star Champs Indonesia di Windows 10/11.',
    highlights: [
      'Dibangun native menggunakan Rust + Slint UI, 100% offline',
      'Installer 1-klik (.exe) tanpa butuh hak Administrator',
      'Integrasi media player & catatan kerja harian lokal',
    ],
    stack: ['Rust', 'Slint UI', 'Windows Desktop', 'GitHub Pages'],
  },
  {
    id: 'spinyin-lyric',
    indexLabel: '08 / 14',
    title: 'Spinyin-lyric for Spotify',
    subtitle: 'Liquid Glass Lyrics Stage & Offline Mandarin-Pinyin',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/spinyin-lyric.webp',
    liveUrl: 'https://eugenewijaya.github.io/spinyin-lyric/',
    repoUrl: 'https://github.com/Eugenewijaya/spinyin-lyric',
    summary:
      'Ekstensi Spicetify yang menampilkan lirik Mandarin ke Pinyin secara offline instan dengan panggung visual Liquid Glass.',
    highlights: [
      'Konversi Hanzi → Pinyin 100% offline menggunakan pinyin-pro',
      'Tersedia di Spicetify Marketplace + installer 1 baris Win/Mac/Linux',
      'Dual-line atau Pinyin-only lyrics stage real-time',
    ],
    stack: ['JavaScript', 'Spicetify', 'CSS Motion', 'Shell'],
  },
  {
    id: 'nikahfix',
    indexLabel: '09 / 14',
    title: 'Nikahfix Digital Invitation',
    subtitle: 'Undangan Pernikahan Sinematik ala Netflix + QR Check-in',
    category: 'Company Profile',
    year: '2026',
    image: '/projects/nikahfix.webp',
    liveUrl: 'https://nikahfix-by-nikahan-kita.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/Nikahfix-by-Nikahan-Kita',
    summary:
      'Template undangan digital interaktif bergaya Netflix lengkap dengan Admin Studio, RSVP, ekspor buku tamu CSV/PDF, dan scanner QR.',
    highlights: [
      'Alur sinematik: preloader, episode cerita, galeri, musik, & wishes',
      'Generator link tamu massal + template undangan WhatsApp otomatis',
      'QR code per tamu & layar scanner kehadiran panitia',
    ],
    stack: ['JavaScript', 'Admin Studio', 'QR Scanner', 'Vercel'],
  },
  {
    id: 'aac-sci',
    indexLabel: '10 / 14',
    title: 'AAC Star Champs',
    subtitle: 'Papan Komunikasi Web (TTS) untuk Anak Non-Verbal',
    category: 'Web & SaaS',
    year: '2026',
    image: '/projects/aac-sci.webp',
    liveUrl: 'https://aac-sci.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/aac-sci',
    summary:
      'Alat Komunikasi Augmentatif & Alternatif berbasis web (PWA) dengan suara Web Speech API prioritas Bahasa Indonesia dan Kid Mode Lock.',
    highlights: [
      'Kid Mode layar penuh dengan kunci PIN 4 digit + long-press',
      'Database Neon PostgreSQL + Drizzle ORM + Vercel Blob foto kustom',
      'Admin CRUD kategori & kartu kosakata siap pakai orang tua/terapis',
    ],
    stack: ['Next.js 15', 'PostgreSQL', 'Drizzle ORM', 'PWA'],
  },
  {
    id: 'lordos-cloud-desktop',
    indexLabel: '11 / 14',
    title: 'LordOS Cloud Desktop',
    subtitle: 'Komputer Virtual 24/7 di Browser + Cloud Firestore',
    category: 'AI & Tools',
    year: '2026',
    image: '/projects/lordos-cloud-desktop.webp',
    liveUrl: 'https://lordos-cloud-desktop.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/lordos-cloud-desktop',
    summary:
      'Desktop virtual berbasis web dengan switcher tampilan Flow/Classic, File Manager Cloud Firestore, Code Editor, dan Terminal Antigravity.',
    highlights: [
      'Berjalan 24/7 gratis di Vercel Hobby + Firestore Always-Free Jakarta',
      'Keamanan sesi HMAC-SHA256 HttpOnly cookie + mode tamu lokal',
      '6 aplikasi desktop terintegrasi langsung di browser',
    ],
    stack: ['JavaScript', 'Firestore', 'Vercel Serverless', 'CSS'],
  },
  {
    id: 'antigravity-telebridge',
    indexLabel: '12 / 14',
    title: 'Miss Yuki TeleBridge Studio',
    subtitle: 'Serverless Telegram Bot Webhook & Command Studio 24/7',
    category: 'AI & Tools',
    year: '2026',
    image: '/projects/antigravity-telebridge.webp',
    liveUrl: 'https://antigravity-telebridge.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/antigravity-telebridge',
    summary:
      'Jembatan webhook Telegram 24/7 tanpa VM dengan simulator perintah bot interaktif dan katalog dispatch 85 repositori.',
    highlights: [
      'Verifikasi header X-Telegram-Bot-Api-Secret-Token yang aman',
      '1-Click verifikasi BotFather, setWebhook, dan kirim pesan HTML',
      'Simulator langsung seluruh perintah bot di browser',
    ],
    stack: ['JavaScript', 'Telegram API', 'Vercel Functions', 'Biome'],
  },
  {
    id: 'inventory-starchamps',
    indexLabel: '13 / 14',
    title: 'InventoryMaster',
    subtitle: 'Manajemen Inventaris Tanpa Server via Google Workspace',
    category: 'Web & SaaS',
    year: '2025',
    image: '/projects/inventory-starchamps.webp',
    liveUrl: 'https://inventory-starchamps-three.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/inventory-starchamps',
    summary:
      'Aplikasi inventaris bisnis yang langsung memanfaatkan Google Sheets sebagai database, Google Drive untuk foto barang, dan Google Docs untuk laporan.',
    highlights: [
      'Login 1-klik Google (NextAuth) tanpa setup database rumit',
      'Upload foto bukti barang streaming ke Google Drive pengguna',
      'Cetak rekap otomatis rapi langsung ke Google Docs',
    ],
    stack: ['Next.js', 'TypeScript', 'Google Workspace API', 'Tailwind CSS'],
  },
  {
    id: 'ho10memo',
    indexLabel: '14 / 14',
    title: 'A Journey Together (BW)',
    subtitle: 'Editorial Digital Memory Book — Buddhist Worship',
    category: 'Company Profile',
    year: '2026',
    image: '/projects/ho10memo.webp',
    liveUrl: 'https://ho10buddhistworship.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/HO10Memo',
    summary:
      'Website apresiasi & galeri kenangan divisi komunitas Buddhist Worship dengan transisi slideshow sinematik yang ringan dan super cepat.',
    highlights: [
      'Arsitektur statis ultra-ringan tanpa ketergantungan server',
      'Slideshow latar otomatis per divisi dengan kurasi tipografi hangat',
      'Dioptimalkan untuk pengalaman buka cepat di perangkat mobile',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
  },
]

export const RATECARDS: RatecardCategory[] = [
  {
    id: 'video',
    eyebrow: 'LAYANAN 01 · KONTEN & MOTION',
    title: 'AI Editor Social Media',
    tagline: 'Konten Reels, TikTok, dan Shorts berretensi tinggi—cepat, rapi, dan penuh dinamika visual.',
    engineNote: 'Ditenagai Gemini Neon / Carbon',
    illustration: '/illustrations/content-creator.svg',
    lottiePath: '/lottie/build.json',
    requirement: 'Syarat wajib: Brief jelas di awal (tujuan, referensi gaya, naskah/footage A-roll bila pakai talent) · Gratis 4x Tiket Revisi.',
    packages: [
      {
        id: 'video-12',
        name: 'Paket 12 Video Konten',
        badge: 'PALING HEMAT',
        price: 'Rp 1.600.000',
        priceNote: 'Setara ~Rp 133rb / video · hemat Rp 620rb',
        recommended: true,
        whatsappLabel: 'Paket 12 Video Konten (AI Editor Social Media)',
        highlights: [
          '12 video konten siap upload (TikTok / Reels / Shorts)',
          'Bebas pilih: A-Roll Real Talent + B-Roll Animation, ATAU Full Animation',
          'Workflow AI visual & motion ditenagai Gemini Neon / Carbon',
          'Gratis 4x Tiket Revisi (minor)',
          'Syarat: brief konten harus jelas sebelum produksi',
        ],
      },
      {
        id: 'video-1',
        name: 'Paket Satuan (1 Video)',
        badge: 'FLEKSIBEL',
        price: 'Rp 185.000',
        priceNote: 'Durasi maksimal 3 menit / video',
        whatsappLabel: 'Paket Satuan 1 Video (AI Editor Social Media)',
        highlights: [
          '1 video konten berdurasi maksimal 3 menit',
          'Bisa A-Roll Real Talent + B-Roll Animation atau Full Animation',
          'Color pacing, subtitle rapi, SFX & transisi modern',
          'Gratis 4x Tiket Revisi (minor)',
          'Syarat: brief harus jelas sebelum pengerjaan dimulai',
        ],
      },
    ],
  },
  {
    id: 'web',
    eyebrow: 'LAYANAN 02 · WEBSITE BISNIS',
    title: 'Jasa Web Company Profile',
    tagline: 'Website profil bisnis cepat, mobile-friendly, dan langsung meningkatkan kepercayaan calon klien.',
    illustration: '/illustrations/web-builder.svg',
    lottiePath: '/lottie/cloudinfra.json',
    requirement: 'Termasuk desain responsif HP & desktop + integrasi tombol WhatsApp · Gratis 4x Tiket Revisi.',
    packages: [
      {
        id: 'web-basic',
        name: 'Basic Package (All-In)',
        badge: 'TERIMA BERES',
        price: 'Rp 500.000',
        priceNote: '+ cPanel sederhana & Include Hosting 1 Tahun',
        recommended: true,
        whatsappLabel: 'Basic Package Web Company Profile (+ cPanel & Hosting 1 Tahun)',
        highlights: [
          'Website Company Profile modern & responsif (HP/Desktop)',
          'Dilengkapi cPanel sederhana untuk pengelolaan dasar',
          'Sudah termasuk Hosting aktif 1 Tahun (langsung online)',
          'Integrasi tombol WhatsApp, Maps & media sosial',
          'Gratis 4x Tiket Revisi (minor)',
        ],
      },
      {
        id: 'web-source',
        name: 'Source Code Only',
        badge: 'DEPLOY MANDIRI',
        price: 'Rp 300.000',
        priceNote: 'Full kode sumber rapi siap hosting sendiri',
        whatsappLabel: 'Paket Source Code Only Web Company Profile',
        highlights: [
          'Full source code bersih & terstruktur siap dipakai',
          'Desain responsif cepat dibuka di semua perangkat',
          'Panduan singkat cara upload ke Vercel / cPanel sendiri',
          'Tanpa biaya langganan bulanan tambahan',
          'Gratis 4x Tiket Revisi (minor)',
        ],
      },
    ],
  },
]

export const REVISION_POLICY = {
  ticketRule:
    '1 Tiket Revisi = 1 kali daftar masukan yang dikumpulkan sekaligus (consolidated feedback), bukan chat terpisah per satu koreksi.',
  minor: {
    title: 'Revisi Minor',
    subtitle: 'Termasuk dalam kuota Gratis 4x Tiket Revisi',
    summary: 'Perbaikan kecil tanpa mengubah konsep utama atau struktur yang sudah disepakati di brief.',
    videoExamples: [
      'Koreksi typo teks, caption, atau penyesuaian ukuran/posisi subtitle',
      'Penyesuaian volume musik latar (BGM), sound effect, atau potong tipis pacing',
      'Ganti warna aksen teks, pergantian 1–2 klip B-roll ringan, atau logo overlay',
    ],
    webExamples: [
      'Ganti teks copywriting, jam operasional, harga, atau tautan WhatsApp/sosmed',
      'Tukar foto/logo/banner di slot yang sudah ada',
      'Penyesuaian warna tombol, ukuran font, atau jarak spasi ringan',
    ],
  },
  major: {
    title: 'Revisi Mayor',
    subtitle: 'Di luar kuota gratis (dihitung penyesuaian biaya / scope baru)',
    summary: 'Perubahan besar yang merombak konsep, alur, atau keluar dari brief awal setelah pengerjaan selesai.',
    videoExamples: [
      'Mengubah konsep cerita, gaya visual total, atau ganti naskah/voice-over dari nol',
      'Menambah durasi melewati batas paket (> 3 menit pada paket satuan)',
      'Mengganti seluruh footage A-roll setelah video selesai dirender',
    ],
    webExamples: [
      'Merombak total struktur layout/tema halaman dari awal',
      'Menambah halaman baru atau fitur kompleks di luar company profile (toko online, payment gateway, login multi-role)',
      'Perubahan arsitektur database atau integrasi sistem pihak ketiga baru',
    ],
  },
} as const

export const COOPERATION_STEPS = [
  { num: '01', title: 'Brief Jelas', desc: 'Sepakati tujuan, referensi & aset' },
  { num: '02', title: 'Konsep', desc: 'Alur visual / struktur halaman' },
  { num: '03', title: 'Produksi', desc: 'Eksekusi coding / AI editing' },
  { num: '04', title: 'Revisi', desc: 'Maks. 4x tiket revisi minor' },
  { num: '05', title: 'Final', desc: 'Serah terima file / tayang live' },
] as const

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    period: '2025 – Sekarang',
    role: 'Graphic Designer & System Builder',
    org: 'Star Champs Indonesia (Full-Time)',
    tag: 'Full-Time',
    points: [
      '200+ desain digital & cetak; growth akun @starchamp.id naik ~200% dalam < 1 tahun',
      'Membangun sistem operasional TheraCare, AAC Web, Meja Digital Rust & Outing Command Center',
      'Head PIC Seminar Nasional "The Journey of Hope" (100+ peserta, kolaborasi Great Eastern Life)',
      'PIC Tenant Walk for Autism 2025 & SPEKIX 2025',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Founder / Commissioner',
    org: 'Sagara Karya Kreanusati',
    tag: 'Agency',
    points: [
      'Agensi kreatif & digital multidisiplin untuk branding, event, konten & solusi web',
    ],
  },
  {
    period: '2024',
    role: 'Cloud Computing Cohort (MSIB)',
    org: 'Bangkit Academy by Google, GoTo & Traveloka',
    tag: '464 Jam',
    points: [
      'Cloud Architecture, DevOps, Backend API & Google Cloud Platform',
      'API Developer untuk Capstone Project PadiCareID',
    ],
  },
  {
    period: 'Agu 2024',
    role: 'Koordinator Sistem Informasi & Fotografer',
    org: 'KLB HIMPSI 2024 — Novotel TangCity',
    tag: 'Event Nasional',
    points: [
      'Merancang web registrasi konseling gratis & sistem e-voting real-time terintegrasi Spreadsheet',
    ],
  },
  {
    period: '2022 – 2024',
    role: 'Freelance Graphic Designer & Video Editor',
    org: 'Fastwork & Klien Mandiri',
    tag: 'Freelance',
    points: [
      'Identitas merek, materi promosi sosial media (Canva) & video promosi bisnis (CapCut)',
    ],
  },
  {
    period: '2022 – 2026',
    role: 'S1 Sistem Informasi (IPK 3.88/4.00) · Ketua BEM 2023–2024',
    org: 'School of Technopreneur Nusantara (STMIK KUWERA)',
    tag: 'Pendidikan',
    points: [
      'Ketua BEM (2023–2024) & Tim Dokumentasi (2022–2023) · PIC Dokumentasi Buddhist Worship',
    ],
  },
]

export const CERTIFICATIONS = [
  { title: 'Implement Load Balancing on Compute Engine', issuer: 'Google Cloud' },
  { title: 'Google Cloud Computing Foundations: Infrastructure', issuer: 'Google Cloud' },
  { title: 'Develop your Google Cloud Network', issuer: 'Google Cloud' },
  { title: 'Build a Secure Google Cloud Network', issuer: 'Google Cloud' },
  { title: 'Video Content Creator Batch 2 (2022)', issuer: 'KOMINFO & EFFION' },
] as const

export const PARTNERS = [
  'Star Champs Indonesia',
  'Sagara Karya Kreanusati',
  'Bangkit Academy',
  'KLB HIMPSI 2024',
  'Buddhist Worship',
  'STMIK Kuwera',
  'Great Eastern Life ID',
] as const

export const STORY_SLIDES: StorySlide[] = [
  {
    id: 'intro',
    chapter: '01 / 08',
    ringLabel: 'Intro',
    timeLabel: 'Baru saja',
    kicker: 'A BOY WITH PALUGADA · 黄玉金',
    title: 'Evid Wijaya',
    subtitle: 'Full-Stack Developer sekaligus AI Social Media Video Editor dari Tangerang.',
    accent: 'ocean',
    visualType: 'portrait',
  },
  {
    id: 'dual-role',
    chapter: '02 / 08',
    ringLabel: 'Dual Role',
    timeLabel: '2m',
    kicker: 'TWO WORLDS · ONE CREATOR',
    title: 'Ngoding Sistem & Edit Konten',
    subtitle: 'Bangun web/app produksi dengan React/Next.js + olah video Reels/TikTok bertenaga Gemini Neon/Carbon.',
    accent: 'cream',
    visualType: 'dual',
  },
  {
    id: 'impact',
    chapter: '03 / 08',
    ringLabel: 'Impact',
    timeLabel: '5m',
    kicker: 'DATA FAKTUAL 2022–2026',
    title: 'Rekam Jejak Terukur',
    subtitle: 'Angka asli dari CV & proyek live—bukan klaim buatan.',
    accent: 'ocean',
    visualType: 'stats',
  },
  {
    id: 'projects',
    chapter: '04 / 08',
    ringLabel: 'Karya',
    timeLabel: '12m',
    kicker: 'LIVE ON VERCEL & GITHUB',
    title: '14+ Proyek Produksi',
    subtitle: 'Dari photobooth LDR video generator, sistem terapi TheraCare, hingga aplikasi Rust desktop.',
    accent: 'ocean',
    visualType: 'projects',
  },
  {
    id: 'rate-video',
    chapter: '05 / 08',
    ringLabel: 'Video',
    timeLabel: '18m',
    kicker: 'RATECARD · GEMINI NEON / CARBON',
    title: 'AI Editor Social Media',
    subtitle: '12 Video Rp 1,6jt atau 1 Video Rp 185rb (max 3 mnt). A-Roll + B-Roll Animasi / Full Animasi.',
    accent: 'terracotta',
    visualType: 'rate-video',
  },
  {
    id: 'rate-web',
    chapter: '06 / 08',
    ringLabel: 'Web',
    timeLabel: '24m',
    kicker: 'RATECARD · COMPANY PROFILE',
    title: 'Jasa Web Company Profile',
    subtitle: 'Basic Rp 500rb (+ cPanel sederhana & Hosting 1 Tahun) atau Source Code Rp 300rb. Gratis 4x revisi.',
    accent: 'cream',
    visualType: 'rate-web',
  },
  {
    id: 'career',
    chapter: '07 / 08',
    ringLabel: 'Karir',
    timeLabel: '1j',
    kicker: 'PENGALAMAN & LEADERSHIP',
    title: 'Star Champs, Bangkit & HIMPSI',
    subtitle: 'Graphic Designer Full-Time, Cloud Cohort 464 jam, eks Ketua BEM STMIK Kuwera.',
    accent: 'ocean',
    visualType: 'career',
  },
  {
    id: 'cta',
    chapter: '08 / 08',
    ringLabel: 'Kontak',
    timeLabel: 'Aktif',
    kicker: 'READY FOR COLLABORATION',
    title: 'Work With Me!',
    subtitle: 'Siapkan brief singkatmu—langsung chat WhatsApp atau unduh CV PDF 2026.',
    accent: 'terracotta',
    visualType: 'cta',
  },
]
