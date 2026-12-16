export interface BrandLogo {
  name: string
  file: string
  group: 'frontend' | 'backend' | 'desktop' | 'creative'
  role: string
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

export const PROFILE = {
  name: 'Evid Wijaya',
  chineseName: '黄玉金',
  handle: '@epidoey',
  tagline: 'A BOY WITH PALUGADA',
  roleHeadline: 'Full-Stack Developer & AI Social Media Video Editor',
  shortBio:
    'Lulusan S1 Sistem Informasi STMIK Kuwera (IPK 3.88) yang sehari-hari bangun web & aplikasi beneran, sekaligus ngedit konten video & motion buat media sosial.',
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

export const PALUGADA_ROLES = [
  'Full-Stack Web & App Developer',
  'AI Social Media Video Editor',
  'Graphic Designer & Visual Storyteller',
  'Cloud & Internal System Builder',
  'IT Project & Event Coordinator',
] as const

export const VERIFIED_METRICS = [
  { value: '200+', numeric: 200, prefix: '', suffix: '+', decimals: 0, label: 'Desain Udah Terbit', source: 'Star Champs Indonesia' },
  { value: '+200%', numeric: 200, prefix: '+', suffix: '%', decimals: 0, label: 'Growth @starchamp.id', source: 'Dalam < 1 Tahun' },
  { value: '14+', numeric: 14, prefix: '', suffix: '+', decimals: 0, label: 'Web & App Beneran Live', source: 'GitHub & Vercel' },
  { value: '3.88', numeric: 3.88, prefix: '', suffix: '', decimals: 2, label: 'IPK S1 Sistem Informasi', source: 'STMIK Kuwera' },
] as const

export const CHAPTERS = [
  { id: 'hero', num: '01', label: 'Kenalan' },
  { id: 'craft', num: '02', label: 'Stack' },
  { id: 'tour', num: '03', label: 'Alur' },
  { id: 'works', num: '04', label: 'Karya' },
  { id: 'ratecard', num: '05', label: 'Ratecard' },
  { id: 'career', num: '06', label: 'Cerita' },
  { id: 'contact', num: '07', label: 'Ngobrol' },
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

export const STUDIO_TOUR_STATIONS: StudioTourStation[] = [
  {
    num: '01',
    roomTag: 'OBROLAN AWAL',
    title: 'Ngobrol & Beresin Brief Dulu',
    subtitle: 'Ceritain aja maumu kayak apa, kasih contoh referensi yang kamu suka, biar kita satu frekuensi dari hari pertama.',
    eta: 'Hari 1',
    deliverables: ['Brief video atau web jelas di awal', 'Sepakati gaya visual & referensi', 'Kunci paket & target waktu bareng'],
    illustration: '/illustrations/revision-guide.svg',
    sticker: '/collage/halftone-eyes.webp',
    logos: ['/logos/figma.svg', '/logos/canva.svg'],
    accentLabel: 'Biar nggak miskom di tengah',
  },
  {
    num: '02',
    roomTag: 'GAMBARAN KASAR',
    title: 'Susun Hook, Alur & Kerangka',
    subtitle: 'Sebelum masuk eksekusi, aku bikin dulu hook 3 detik pertama buat video atau kerangka halaman buat web-nya.',
    eta: 'Hari 1–2',
    deliverables: ['Hook & pacing script video AI', 'Struktur section web yang enak dibaca', 'Kamu cek dulu, kalau cocok baru gas'],
    illustration: '/illustrations/content-creator.svg',
    sticker: '/collage/halftone-camera.webp',
    logos: ['/logos/framer.svg', '/logos/figma.svg'],
    accentLabel: 'AI-Assisted Creative Flow',
  },
  {
    num: '03',
    roomTag: 'DAPUR PRODUKSI',
    title: 'Eksekusi Coding & AI Editing',
    subtitle: 'Di sini aku mulai ngoding web-nya sampai responsif di HP, atau ngerakit A-Roll talent + B-Roll animasi / full animation.',
    eta: 'Hari 2–4',
    deliverables: ['Web ngebut & rapi di HP maupun laptop', 'Subtitle rapi, SFX, pacing & motion', 'Kirim link preview atau draft HD'],
    illustration: '/illustrations/developer.svg',
    sticker: '/collage/halftone-megaphone.webp',
    logos: ['/logos/react.svg', '/logos/nextjs.svg', '/logos/ffmpeg.svg'],
    accentLabel: 'Ngoding + Editing · 1 Orang',
  },
  {
    num: '04',
    roomTag: 'CEK BARENG',
    title: 'Gratis 4x Tiket Revisi Minor',
    subtitle: 'Ada bagian yang masih kurang sreg? Kumpulin aja catatannya per tiket, langsung aku rapihin tanpa drama.',
    eta: 'Hari 4–5',
    deliverables: ['Gratis 4x tiket revisi minor', 'Poles teks, warna, ritme & detail', 'Aturan minor/mayor terbuka sejak awal'],
    illustration: '/illustrations/video-editor.svg',
    sticker: '/collage/halftone-butterfly.webp',
    logos: ['/logos/typescript.svg', '/logos/tailwindcss.svg'],
    accentLabel: 'Enak & transparan buat dua pihak',
  },
  {
    num: '05',
    roomTag: 'SIAP TAYANG',
    title: 'File Final HD & Web Live Online',
    subtitle: 'Master video langsung siap upload, atau web langsung tayang online lengkap sama akses cPanel / source code-nya.',
    eta: 'Beres!',
    deliverables: ['Video final 9:16 / 16:9 bebas watermark', 'Akses cPanel + hosting 1 thn / source code', 'Tetap bisa chat kalau ada yang bingung'],
    illustration: '/illustrations/launch.svg',
    sticker: '/collage/halftone-hand.webp',
    logos: ['/logos/vercel.svg', '/logos/github.svg', '/logos/googlecloud.svg'],
    accentLabel: 'Beres & siap dipakai cari cuan',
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
  // Frontend, Web & Motion (12)
  { name: 'React', file: '/logos/react.svg', group: 'frontend', role: 'UI Library' },
  { name: 'Next.js', file: '/logos/nextjs.svg', group: 'frontend', role: 'Full-Stack React' },
  { name: 'TypeScript', file: '/logos/typescript.svg', group: 'frontend', role: 'Type-Safe JS' },
  { name: 'JavaScript', file: '/logos/javascript.svg', group: 'frontend', role: 'Web Core' },
  { name: 'Tailwind CSS', file: '/logos/tailwindcss.svg', group: 'frontend', role: 'Styling System' },
  { name: 'Vite', file: '/logos/vite.svg', group: 'frontend', role: 'Fast Bundler' },
  { name: 'HTML5', file: '/logos/html5.svg', group: 'frontend', role: 'Semantic Web' },
  { name: 'CSS3', file: '/logos/css3.svg', group: 'frontend', role: 'Layout & Motion' },
  { name: 'Three.js', file: '/logos/threejs.svg', group: 'frontend', role: '3D & WebGL' },
  { name: 'Framer Motion', file: '/logos/framer.svg', group: 'frontend', role: 'Spring Motion' },
  { name: 'shadcn/ui', file: '/logos/shadcnui.svg', group: 'frontend', role: 'UI Primitives' },
  { name: 'PWA', file: '/logos/pwa.svg', group: 'frontend', role: 'Installable Web' },

  // Backend, Database & Cloud (13)
  { name: 'Node.js', file: '/logos/nodejs.svg', group: 'backend', role: 'JS Runtime' },
  { name: 'Python', file: '/logos/python.svg', group: 'backend', role: 'AI & Scripting' },
  { name: 'PostgreSQL', file: '/logos/postgresql.svg', group: 'backend', role: 'SQL Database' },
  { name: 'Drizzle ORM', file: '/logos/drizzle.svg', group: 'backend', role: 'Type-Safe SQL' },
  { name: 'Firebase', file: '/logos/firebase.svg', group: 'backend', role: 'Cloud Firestore' },
  { name: 'Google Cloud', file: '/logos/googlecloud.svg', group: 'backend', role: '4x Certified' },
  { name: 'Vercel', file: '/logos/vercel.svg', group: 'backend', role: 'Edge Hosting' },
  { name: 'cPanel', file: '/logos/cpanel.svg', group: 'backend', role: 'Web Hosting' },
  { name: 'Docker', file: '/logos/docker.svg', group: 'backend', role: 'Containers' },
  { name: 'Git', file: '/logos/git.svg', group: 'backend', role: 'Version Control' },
  { name: 'GitHub', file: '/logos/github.svg', group: 'backend', role: '40+ Repos' },
  { name: 'Google Sheets API', file: '/logos/googlesheets.svg', group: 'backend', role: 'Live Sync DB' },
  { name: 'Google Drive API', file: '/logos/googledrive.svg', group: 'backend', role: 'Cloud Media' },

  // Desktop, Vision, Testing & CLI (11)
  { name: 'Rust', file: '/logos/rust.svg', group: 'desktop', role: 'Native Desktop' },
  { name: 'Electron', file: '/logos/electron.svg', group: 'desktop', role: 'Cross-Platform App' },
  { name: 'OpenCV', file: '/logos/opencv.svg', group: 'desktop', role: 'Computer Vision' },
  { name: 'Telegram API', file: '/logos/telegram.svg', group: 'desktop', role: 'Bot Webhook' },
  { name: 'Spicetify / Spotify', file: '/logos/spotify.svg', group: 'desktop', role: 'Audio Extension' },
  { name: 'Playwright', file: '/logos/playwright.svg', group: 'desktop', role: 'Browser QA' },
  { name: 'Vitest', file: '/logos/vitest.svg', group: 'desktop', role: 'Unit Testing' },
  { name: 'Biome', file: '/logos/biome.svg', group: 'desktop', role: 'Fast Linter' },
  { name: 'VS Code', file: '/logos/vscode.svg', group: 'desktop', role: 'Daily Editor' },
  { name: 'PowerShell', file: '/logos/powershell.svg', group: 'desktop', role: 'Windows CLI' },
  { name: 'Linux', file: '/logos/linux.svg', group: 'desktop', role: 'Server & Shell' },

  // Video Editing, Design & AI Creative (10)
  { name: 'Canva', file: '/logos/canva.svg', group: 'creative', role: '200+ Designs' },
  { name: 'Figma', file: '/logos/figma.svg', group: 'creative', role: 'UI & Wireframe' },
  { name: 'FFmpeg', file: '/logos/ffmpeg.svg', group: 'creative', role: 'Video Pipeline' },
  { name: 'Google Gemini', file: '/logos/googlegemini.svg', group: 'creative', role: 'AI Workflow' },
  { name: 'Claude', file: '/logos/claude.svg', group: 'creative', role: 'AI Coding & Copy' },
  { name: 'Meta Business', file: '/logos/meta.svg', group: 'creative', role: 'Social Growth' },
  { name: 'Instagram', file: '/logos/instagram.svg', group: 'creative', role: 'Reels & Feeds' },
  { name: 'TikTok', file: '/logos/tiktok.svg', group: 'creative', role: 'Short-Form Video' },
  { name: 'YouTube', file: '/logos/youtube.svg', group: 'creative', role: 'Shorts & Long' },
  { name: 'Google Docs', file: '/logos/googledocs.svg', group: 'creative', role: 'Auto Reports' },
]

export const DUAL_TRACKS = [
  {
    id: 'dev',
    num: '01',
    badge: 'SISI NGODING-KU',
    title: 'Dari Web Company Profile Sampai Aplikasi Beneran',
    caption: 'Suka bikin hal yang beneran dipakai orang: mulai dari landing page bisnis yang cepet dibuka, sistem jadwal klinik terapi, sampai aplikasi desktop.',
    illustration: '/illustrations/developer.svg',
    lottiePath: '/lottie/coding.json',
    chips: ['Web Company Profile', 'Next.js & React', 'Cloud GCP & Vercel', 'Desktop Rust / Windows'],
    logos: ['/logos/react.svg', '/logos/nextjs.svg', '/logos/typescript.svg', '/logos/rust.svg', '/logos/googlecloud.svg', '/logos/vercel.svg'],
  },
  {
    id: 'editor',
    num: '02',
    badge: 'SISI KONTEN & AI EDITOR',
    title: 'Ngedit Video Sosmed yang Enak Ditonton Sampai Habis',
    caption: 'Workflow AI visual & motion buat Reels, TikTok, dan Shorts—mau pakai talent asli + B-Roll animasi atau full animation, dua-duanya jalan.',
    illustration: '/illustrations/video-editor.svg',
    lottiePath: '/lottie/build.json',
    chips: ['AI Motion Workflow', 'A-Roll + B-Roll Motion', 'Full Animation', 'CapCut & FFmpeg'],
    logos: ['/logos/canva.svg', '/logos/figma.svg', '/logos/ffmpeg.svg', '/logos/tiktok.svg', '/logos/instagram.svg', '/logos/meta.svg'],
  },
] as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'seeyou-babe-photobooth',
    indexLabel: '01 / 14',
    title: 'seeyou babe photobooth',
    subtitle: 'Photobooth LDR + Langsung Export Video Vertikal 9:16',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/seeyou-babe-photobooth.webp',
    liveUrl: 'https://seeyou-babe-photobooth.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/seeyou-babe-photobooth',
    summary:
      'Awalnya iseng bikin photobooth split-strip 2×4 buat pasangan LDR—eh sekalian aku tambahin peta jarak kota dan generator video vertikal 9:16 langsung di browser.',
    highlights: [
      'Render animasi rute pesawat + odometer KM langsung lewat HTML5 Canvas & MediaRecorder',
      'Link otomatis hapus dalam 24 jam & foto 7 hari biar privasi tetap aman',
      'Sekalian dibikinin promo film web 30 detik (9:16 & 16:9)',
    ],
    stack: ['Next.js', 'TypeScript', 'Canvas Video', 'Vercel'],
    featured: true,
  },
  {
    id: 'star-champs',
    indexLabel: '02 / 14',
    title: 'Star Champs Indonesia',
    subtitle: 'Web Company Profile — Pusat Terapi Anak',
    category: 'Company Profile',
    year: '2025',
    image: '/projects/star-champs.webp',
    liveUrl: 'https://star-champs.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/star-champs',
    summary:
      'Website profil resmi tempat aku berkarya sekarang—dirancang hangat, gampang dibaca orang tua dari HP, dan langsung nyambung ke WhatsApp.',
    highlights: [
      'Tampilan ramah orang tua, ringan dibuka di HP maupun laptop',
      'Langsung terhubung ke WhatsApp & akun @starchamp.id',
      'Contoh nyata hasil layanan Jasa Web Company Profile-ku',
    ],
    stack: ['React', 'Tailwind CSS', 'SEO', 'Vercel'],
    featured: true,
  },
  {
    id: 'evid-skill',
    indexLabel: '03 / 14',
    title: 'evid-skill v2.2',
    subtitle: 'Kumpulan Skill AI, Vision & MCP Andalan (118+ Repo)',
    category: 'AI & Tools',
    year: '2026',
    image: '/projects/evid-skill.webp',
    liveUrl: 'https://eugenewijaya.github.io/evid-skill/',
    repoUrl: 'https://github.com/Eugenewijaya/evid-skill',
    summary:
      'Alat bantu open-source yang aku rakit sendiri buat nyatuin 118+ repo kerja harian—dari editing video, anti-slop UI, sampai auto-deploy gratis.',
    highlights: [
      '30 Agent Skills siap pakai lintas Windows, Linux & macOS',
      'Bantu ngebutin produksi tanpa ngorbanin kualitas',
      'Punya halaman katalog interaktif sendiri di GitHub Pages',
    ],
    stack: ['JavaScript', 'Python', 'MCP', 'GitHub Pages'],
    featured: true,
  },
  {
    id: 'theracare-parent',
    indexLabel: '04 / 14',
    title: 'TheraCare Platform',
    subtitle: 'Sistem Pusat Terapi Anak (Dari Skripsi Jadi Produksi)',
    category: 'Web & SaaS',
    year: '2026',
    image: '/projects/theracare-parent.webp',
    liveUrl: 'https://parenttheracareid.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya',
    summary:
      'Mulai dari tugas skripsi, akhirnya dipakai beneran buat ngatur jadwal terapi biar nggak bentrok plus laporan perkembangan anak ke orang tua.',
    highlights: [
      'Dipakai operasional beneran di pusat terapi anak berkebutuhan khusus',
      'Punya 3 portal rapi: Admin, Terapis, dan Orang Tua',
      'Orang tua bisa pantau sesi & perkembangan secara real-time',
    ],
    stack: ['TypeScript', 'Next.js', 'REST API', 'Vercel'],
  },
  {
    id: 'phantomcast',
    indexLabel: '05 / 14',
    title: 'PhantomCast Studio',
    subtitle: 'Kamera Virtual, Filter AR, VTuber & Pengubah Suara (<25ms)',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/phantomcast.webp',
    liveUrl: 'https://eugenewijaya.github.io/phantomcast/',
    repoUrl: 'https://github.com/Eugenewijaya/phantomcast',
    summary:
      'Aplikasi Windows (.exe) buat kreator & meeting online: bisa "ngilang" pakai gestur tangan, pasang avatar VTuber, sampai ubah suara secara lokal.',
    highlights: [
      '100% jalan lokal di PC tanpa perlu server berbayar',
      'Voice changer DSP super cepet dengan latensi <25ms',
      'Langsung kebaca di Zoom, Google Meet, dan Discord',
    ],
    stack: ['Electron', 'Three.js', 'Computer Vision', 'DSP Audio'],
  },
  {
    id: 'outing-sci-2026',
    indexLabel: '06 / 14',
    title: 'Event Command Center',
    subtitle: 'Web Panitia Outing Bandung + Sync Google Sheets',
    category: 'Web & SaaS',
    year: '2026',
    image: '/projects/outing-sci-2026.webp',
    liveUrl: 'https://outing-sci-2026.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/outing-sci-2026',
    summary:
      'Biar panitia outing nggak pusing buka-tutup banyak file—rundown, kamar, logistik, sampai anggaran semua nyatu dan sinkron otomatis ke Google Sheets.',
    highlights: [
      'Sinkron 2 arah real-time langsung ke Google Sheets API v4',
      'Pembagian akses rapi (Admin, PIC Divisi, Viewer) + bisa di-install kayak app',
      'Lolos 19/19 unit test Vitest & gampang dipakai ulang buat event lain',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Google Sheets API', 'shadcn/ui'],
  },
  {
    id: 'sci-dekstop',
    indexLabel: '07 / 14',
    title: 'Meja Digital & Cartoon Dock',
    subtitle: 'Aplikasi Desktop Native Ringan (<50 MB RAM) pakai Rust',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/sci-dekstop.webp',
    liveUrl: 'https://eugenewijaya.github.io/sci-dekstop/',
    repoUrl: 'https://github.com/Eugenewijaya/sci-dekstop',
    summary:
      'Papan catatan desktop plus dock bergaya kartun yang super ringan buat bantu kerja harian staf & guru pendamping di Windows 10/11.',
    highlights: [
      'Dibangun native pakai Rust + Slint UI, jalan 100% offline',
      'Installer 1-klik (.exe) tanpa ribet minta izin Admin',
      'Ada media player & catatan harian lokal yang langsung nempel',
    ],
    stack: ['Rust', 'Slint UI', 'Windows Desktop', 'GitHub Pages'],
  },
  {
    id: 'spinyin-lyric',
    indexLabel: '08 / 14',
    title: 'Spinyin-lyric for Spotify',
    subtitle: 'Lirik Mandarin → Pinyin Offline di Spotify',
    category: 'Creative & Motion',
    year: '2026',
    image: '/projects/spinyin-lyric.webp',
    liveUrl: 'https://eugenewijaya.github.io/spinyin-lyric/',
    repoUrl: 'https://github.com/Eugenewijaya/spinyin-lyric',
    summary:
      'Sering pengen nyanyi lagu Mandarin di Spotify tapi bingung baca Hanzi-nya? Ekstensi ini langsung munculin Pinyin offline dengan tampilan Liquid Glass.',
    highlights: [
      'Ubah Hanzi jadi Pinyin 100% offline seketika',
      'Sudah masuk Spicetify Marketplace + installer 1 baris Win/Mac/Linux',
      'Bisa pilih mode dua baris atau Pinyin aja',
    ],
    stack: ['JavaScript', 'Spicetify', 'CSS Motion', 'Shell'],
  },
  {
    id: 'nikahfix',
    indexLabel: '09 / 14',
    title: 'Nikahfix Digital Invitation',
    subtitle: 'Undangan Nikah Gaya Netflix + QR Check-in Tamu',
    category: 'Company Profile',
    year: '2026',
    image: '/projects/nikahfix.webp',
    liveUrl: 'https://nikahfix-by-nikahan-kita.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/Nikahfix-by-Nikahan-Kita',
    summary:
      'Undangan digital interaktif ala Netflix lengkap sama Admin Studio, kirim link tamu massal via WhatsApp, RSVP, sampai scanner QR pas hari-H.',
    highlights: [
      'Alur cerita sinematik: preloader, episode kisah, galeri, musik & ucapan',
      'Bikin link nama tamu massal + pesan WA otomatis sekali klik',
      'Ada QR unik per tamu dan layar scan buat panitia penerima tamu',
    ],
    stack: ['JavaScript', 'Admin Studio', 'QR Scanner', 'Vercel'],
  },
  {
    id: 'aac-sci',
    indexLabel: '10 / 14',
    title: 'AAC Star Champs',
    subtitle: 'Papan Komunikasi Suara (TTS) buat Anak Non-Verbal',
    category: 'Web & SaaS',
    year: '2026',
    image: '/projects/aac-sci.webp',
    liveUrl: 'https://aac-sci.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/aac-sci',
    summary:
      'Salah satu proyek paling bermakna: papan komunikasi web bersuara Bahasa Indonesia biar anak non-verbal lebih gampang nyampein keinginannya.',
    highlights: [
      'Ada Kid Mode layar penuh dikunci PIN 4 digit biar anak nggak salah pencet',
      'Backend PostgreSQL + Drizzle ORM + upload foto kartu sendiri',
      'Orang tua & terapis gampang nambah kosakata baru kapan aja',
    ],
    stack: ['Next.js 15', 'PostgreSQL', 'Drizzle ORM', 'PWA'],
  },
  {
    id: 'lordos-cloud-desktop',
    indexLabel: '11 / 14',
    title: 'LordOS Cloud Desktop',
    subtitle: 'Desktop Virtual 24/7 di Browser + Cloud Firestore',
    category: 'AI & Tools',
    year: '2026',
    image: '/projects/lordos-cloud-desktop.webp',
    liveUrl: 'https://lordos-cloud-desktop.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/lordos-cloud-desktop',
    summary:
      'Eksperimen bikin ruang kerja ala OS di dalam browser: ada File Manager Cloud Firestore, Code Editor, sampai Terminal yang nyala 24/7 gratis.',
    highlights: [
      'Jalan 24/7 gratis di Vercel Hobby + Firestore Jakarta',
      'Login aman pakai HMAC-SHA256 HttpOnly cookie + mode tamu buat nyoba',
      '6 aplikasi mini nyatu di satu layar browser',
    ],
    stack: ['JavaScript', 'Firebase', 'Vercel Serverless', 'CSS3'],
  },
  {
    id: 'antigravity-telebridge',
    indexLabel: '12 / 14',
    title: 'Miss Yuki TeleBridge Studio',
    subtitle: 'Webhook Bot Telegram 24/7 + Simulator Perintah',
    category: 'AI & Tools',
    year: '2026',
    image: '/projects/antigravity-telebridge.webp',
    liveUrl: 'https://antigravity-telebridge.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/antigravity-telebridge',
    summary:
      'Jembatan bot Telegram serverless tanpa perlu sewa VPS, lengkap sama simulator buat ngetes perintah bot langsung dari browser.',
    highlights: [
      'Verifikasi aman pakai header secret token Telegram resmi',
      'Tes BotFather, pasang webhook & kirim pesan HTML dalam 1 klik',
      'Bisa coba seluruh perintah bot langsung di web-nya',
    ],
    stack: ['JavaScript', 'Telegram API', 'Vercel Functions', 'Biome'],
  },
  {
    id: 'inventory-starchamps',
    indexLabel: '13 / 14',
    title: 'InventoryMaster',
    subtitle: 'Catat Stok Barang Gratis Pakai Google Workspace',
    category: 'Web & SaaS',
    year: '2025',
    image: '/projects/inventory-starchamps.webp',
    liveUrl: 'https://inventory-starchamps-three.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/inventory-starchamps',
    summary:
      'Aplikasi inventaris praktis tanpa biaya server bulanan: datanya masuk Google Sheets, foto barang masuk Google Drive, rekap otomatis jadi Google Docs.',
    highlights: [
      'Login 1 klik pakai akun Google tanpa pusing setup database',
      'Upload foto bukti barang langsung tersimpan ke Google Drive',
      'Rekap laporan rapi tinggal cetak lewat Google Docs',
    ],
    stack: ['Next.js', 'TypeScript', 'Google Workspace API', 'Tailwind CSS'],
  },
  {
    id: 'ho10memo',
    indexLabel: '14 / 14',
    title: 'A Journey Together (BW)',
    subtitle: 'Buku Kenangan Digital — Komunitas Buddhist Worship',
    category: 'Company Profile',
    year: '2026',
    image: '/projects/ho10memo.webp',
    liveUrl: 'https://ho10buddhistworship.vercel.app',
    repoUrl: 'https://github.com/Eugenewijaya/HO10Memo',
    summary:
      'Web apresiasi & galeri kenangan divisi komunitas Buddhist Worship—dibuat super ringan biar enak dibuka bareng-bareng dari HP.',
    highlights: [
      'Arsitektur statis super ngebut tanpa loading berat',
      'Slideshow foto tiap divisi dengan suasana hangat & rapi',
      'Nyaman dibuka langsung dari link grup WhatsApp',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
  },
]

export const RATECARDS: RatecardCategory[] = [
  {
    id: 'video',
    eyebrow: 'LAYANAN 01 · KONTEN & MOTION',
    title: 'AI Editor Social Media',
    tagline: 'Lagi butuh stok Reels, TikTok, atau Shorts yang cepet, rapi, dan bikin orang betah nonton? Aku bantuin dari raw footage sampai siap upload.',
    engineNote: 'AI-Assisted Motion & Editing',
    illustration: '/illustrations/content-creator.svg',
    lottiePath: '/lottie/build.json',
    requirement: 'Syaratnya santai tapi penting: brief di awal harus jelas ya (tujuan, referensi gaya, naskah/footage A-roll kalau pakai talent) · Gratis 4x Tiket Revisi.',
    packages: [
      {
        id: 'video-12',
        name: 'Paket 12 Video Konten',
        badge: 'PALING HEMAT',
        price: 'Rp 1.600.000',
        priceNote: 'Jatuhnya ~Rp 133rb / video · hemat Rp 620rb',
        recommended: true,
        whatsappLabel: 'Paket 12 Video Konten (AI Editor Social Media)',
        highlights: [
          '12 video konten siap upload (TikTok / Reels / Shorts)',
          'Bebas pilih: A-Roll Real Talent + B-Roll Animation, ATAU Full Animation',
          'Workflow AI visual, motion graphics, subtitle rapi & pacing retensi',
          'Gratis 4x Tiket Revisi (minor)',
          'Syarat: brief konten jelas dulu sebelum mulai produksi',
        ],
      },
      {
        id: 'video-1',
        name: 'Paket Satuan (1 Video)',
        badge: 'COBA DULU',
        price: 'Rp 185.000',
        priceNote: 'Durasi maksimal 3 menit / video',
        whatsappLabel: 'Paket Satuan 1 Video (AI Editor Social Media)',
        highlights: [
          '1 video konten durasi maksimal 3 menit (cocok buat tes kecocokan)',
          'Bisa A-Roll Real Talent + B-Roll Animation atau Full Animation',
          'Sudah termasuk pacing, subtitle rapi, SFX & transisi kekinian',
          'Gratis 4x Tiket Revisi (minor)',
          'Syarat: brief jelas sebelum pengerjaan dimulai',
        ],
      },
    ],
  },
  {
    id: 'web',
    eyebrow: 'LAYANAN 02 · WEBSITE BISNIS',
    title: 'Jasa Web Company Profile',
    tagline: 'Pengen bisnis, klinik, atau komunitasmu kelihatan lebih niat & gampang dipercaya klien baru? Aku bikinin web-nya yang ngebut di HP.',
    illustration: '/illustrations/web-builder.svg',
    lottiePath: '/lottie/cloudinfra.json',
    requirement: 'Sudah responsif di HP & laptop + tombol WhatsApp langsung nyambung · Gratis 4x Tiket Revisi.',
    packages: [
      {
        id: 'web-basic',
        name: 'Basic Package (Terima Beres)',
        badge: 'REKOMENDASI',
        price: 'Rp 500.000',
        priceNote: '+ cPanel sederhana & Include Hosting 1 Tahun',
        recommended: true,
        whatsappLabel: 'Basic Package Web Company Profile (+ cPanel & Hosting 1 Tahun)',
        highlights: [
          'Website Company Profile modern & rapi di HP maupun desktop',
          'Dapat cPanel sederhana buat kelola kebutuhan dasar',
          'Sudah include Hosting aktif 1 Tahun (tinggal pakai, langsung online)',
          'Tombol WhatsApp, peta lokasi & link sosmed langsung nyambung',
          'Gratis 4x Tiket Revisi (minor)',
        ],
      },
      {
        id: 'web-source',
        name: 'Source Code Only',
        badge: 'HOSTING SENDIRI',
        price: 'Rp 300.000',
        priceNote: 'Full kode sumber rapi siap kamu upload sendiri',
        whatsappLabel: 'Paket Source Code Only Web Company Profile',
        highlights: [
          'Full source code bersih & gampang diutak-atik lagi',
          'Tampilan responsif & ringan dibuka di semua perangkat',
          'Aku kasih panduan singkat cara upload ke Vercel / cPanel sendiri',
          'Nggak ada biaya langganan bulanan tambahan',
          'Gratis 4x Tiket Revisi (minor)',
        ],
      },
    ],
  },
]

export const REVISION_POLICY = {
  ticketRule:
    'Biar sama-sama enak: 1 Tiket Revisi = 1 kali daftar koreksi yang dikumpulin sekaligus ya, bukan chat satu-satu tiap menit.',
  minor: {
    title: 'Revisi Minor',
    subtitle: 'Gratis dalam kuota 4x Tiket Revisi kamu',
    summary: 'Polesan ringan yang nggak ngerombak konsep utama atau brief awal yang udah kita sepakati.',
    videoExamples: [
      'Benerin typo teks, caption, atau geser posisi/ukuran subtitle',
      'Naik-turunin volume BGM, sound effect, atau potong tipis pacing biar makin pas',
      'Ganti warna aksen teks, tukar 1–2 klip B-roll ringan, atau geser logo',
    ],
    webExamples: [
      'Ganti teks copywriting, jam buka, harga, atau nomor WhatsApp/sosmed',
      'Tukar foto, logo, atau banner di slot yang sudah ada',
      'Sesuaiin warna tombol, ukuran huruf, atau jarak spasi tipis',
    ],
  },
  major: {
    title: 'Revisi Mayor',
    subtitle: 'Di luar kuota gratis (kita obrolin penyesuaian biayanya dulu)',
    summary: 'Perubahan besar yang ngubah total arah konsep atau nambah fitur di luar kesepakatan brief awal.',
    videoExamples: [
      'Ganti total konsep cerita, gaya visual, atau rekam ulang naskah/voice-over dari nol',
      'Nambah durasi lewat dari batas paket (> 3 menit buat paket satuan)',
      'Ganti seluruh rekaman A-roll setelah video selesai dirender',
    ],
    webExamples: [
      'Rombak total struktur layout atau ganti tema halaman dari awal',
      'Nambah halaman/fitur besar di luar company profile (toko online, payment gateway, login multi-role)',
      'Ubah arsitektur database atau sambungin sistem pihak ketiga baru',
    ],
  },
} as const

export const COOPERATION_STEPS = [
  { num: '01', title: 'Brief Jelas', desc: 'Ngobrol tujuan, referensi & aset' },
  { num: '02', title: 'Konsep', desc: 'Cek hook video / kerangka web' },
  { num: '03', title: 'Produksi', desc: 'Gas ngoding / AI editing' },
  { num: '04', title: 'Revisi', desc: 'Gratis maks. 4x tiket minor' },
  { num: '05', title: 'Tayang!', desc: 'Serah terima file / web online' },
] as const

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    period: '2025 – Sekarang',
    role: 'Graphic Designer & System Builder',
    org: 'Star Champs Indonesia (Full-Time)',
    tag: 'Full-Time',
    points: [
      'Bikin 200+ desain digital & cetak; ikut bantu akun @starchamp.id naik ~200% dalam < 1 tahun',
      'Ngoding sistem internal beneran: TheraCare, AAC Web, Meja Digital Rust & Outing Command Center',
      'Dipercaya jadi Head PIC Seminar Nasional "The Journey of Hope" (100+ peserta, bareng Great Eastern Life)',
      'Pegang PIC Tenant di Walk for Autism 2025 & SPEKIX 2025',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Founder / Commissioner',
    org: 'Sagara Karya Kreanusati',
    tag: 'Agency',
    points: [
      'Bangun studio kecil bareng tim buat ngerjain branding, dokumentasi event, konten & proyek web',
    ],
  },
  {
    period: '2024',
    role: 'Cloud Computing Cohort (MSIB)',
    org: 'Bangkit Academy by Google, GoTo & Traveloka',
    tag: '464 Jam',
    points: [
      'Belajar intensif Cloud Architecture, DevOps, Backend API & Google Cloud Platform',
      'Pegang peran API Developer buat aplikasi Capstone PadiCareID',
    ],
  },
  {
    period: 'Agu 2024',
    role: 'Koordinator Sistem Informasi & Fotografer',
    org: 'KLB HIMPSI 2024 — Novotel TangCity',
    tag: 'Event Nasional',
    points: [
      'Bikin web pendaftaran konseling gratis & sistem e-voting real-time nyambung Spreadsheet + motret acara',
    ],
  },
  {
    period: '2022 – 2024',
    role: 'Freelance Graphic Designer & Video Editor',
    org: 'Fastwork & Klien Mandiri',
    tag: 'Freelance',
    points: [
      'Awal mula jam terbang: ngerjain identitas brand, feed sosmed (Canva) & video promosi bisnis (CapCut)',
    ],
  },
  {
    period: '2022 – 2026',
    role: 'S1 Sistem Informasi (IPK 3.88/4.00) · Ketua BEM 2023–2024',
    org: 'School of Technopreneur Nusantara (STMIK KUWERA)',
    tag: 'Kuliah',
    points: [
      'Sempat jadi Ketua BEM (2023–2024), Tim Dokumentasi (2022–2023) & PIC Dokumentasi Buddhist Worship',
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
    ringLabel: 'Kenalan',
    timeLabel: 'Baru saja',
    kicker: 'HAI! KENALIN AKU · 黄玉金',
    title: 'Evid Wijaya',
    subtitle: 'Full-Stack Developer yang juga aktif jadi AI Social Media Video Editor dari Tangerang. Salam kenal!',
    accent: 'ocean',
    visualType: 'portrait',
  },
  {
    id: 'dual-role',
    chapter: '02 / 08',
    ringLabel: 'Palugada',
    timeLabel: '2m',
    kicker: 'KENAPA AKU BANYAK BISANYA?',
    title: 'In This Economy, Jadi Palugada!',
    subtitle: 'Photographer, EO, editor, talent, programmer, peer tutor buat adik-adik, sampai komedian (skill pasif biar nggak kaku wkwkwk).',
    accent: 'cream',
    visualType: 'dual',
  },
  {
    id: 'impact',
    chapter: '03 / 08',
    ringLabel: 'Angka',
    timeLabel: '5m',
    kicker: 'BIAR NGGAK CUMA KATANYA',
    title: 'Jejak Nyata 2022–2026',
    subtitle: 'Semua angka asli dari kerjaan harian, CV & repo live—nggak ada yang dikarang.',
    accent: 'ocean',
    visualType: 'stats',
  },
  {
    id: 'projects',
    chapter: '04 / 08',
    ringLabel: 'Karya',
    timeLabel: '12m',
    kicker: 'BENERAN LIVE DI WEB',
    title: '14+ Karya yang Udah Jalan',
    subtitle: 'Dari photobooth LDR, sistem klinik terapi TheraCare, sampai aplikasi desktop Rust.',
    accent: 'ocean',
    visualType: 'projects',
  },
  {
    id: 'rate-video',
    chapter: '05 / 08',
    ringLabel: 'Video',
    timeLabel: '18m',
    kicker: 'RATECARD · VIDEO & MOTION',
    title: 'Butuh Edit Video Sosmed?',
    subtitle: '12 Video Rp 1,6jt atau satuan Rp 185rb (max 3 mnt). A-Roll + B-Roll Animasi / Full Animasi.',
    accent: 'terracotta',
    visualType: 'rate-video',
  },
  {
    id: 'rate-web',
    chapter: '06 / 08',
    ringLabel: 'Web',
    timeLabel: '24m',
    kicker: 'RATECARD · COMPANY PROFILE',
    title: 'Atau Mau Bikin Web Bisnis?',
    subtitle: 'Basic Rp 500rb (+ cPanel sederhana & Hosting 1 Tahun) atau Source Code Rp 300rb. Gratis 4x revisi.',
    accent: 'cream',
    visualType: 'rate-web',
  },
  {
    id: 'career',
    chapter: '07 / 08',
    ringLabel: 'Cerita',
    timeLabel: '1j',
    kicker: 'PERJALANAN SINGKAT',
    title: 'Star Champs, Bangkit & HIMPSI',
    subtitle: 'Dari freelance kuliah, Ketua BEM, Cloud Cohort 464 jam, sampai bangun sistem full-time.',
    accent: 'ocean',
    visualType: 'career',
  },
  {
    id: 'cta',
    chapter: '08 / 08',
    ringLabel: 'Ngobrol',
    timeLabel: 'Aktif',
    kicker: 'PROYEK ATAU REKRUTMEN · TERBUKA',
    title: 'Yuk Ngobrol Dulu!',
    subtitle: 'Lagi cari partner konten/web atau kandidat buat timmu? Chat santai lewat WhatsApp atau unduh CV-ku.',
    accent: 'terracotta',
    visualType: 'cta',
  },
]
