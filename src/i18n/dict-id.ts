import type { TranslationDictionary } from './schema'

export const DICT_ID: TranslationDictionary = {
  nav: {
    subtitle: 'Dev × AI Editor',
    storyBtn: 'Cerita Singkat',
    bookingBtn: 'Booking',
    cvBtn: 'CV',
    downloadCvFull: 'Unduh CV PDF',
    bookingFull: 'Booking Paket',
  },
  chapters: {
    hero: 'Kenalan',
    craft: 'Stack',
    tour: 'Alur',
    works: 'Karya',
    ratecard: 'Ratecard',
    career: 'Cerita',
    contact: 'Ngobrol',
  },
  marquee: [
    'FULL-STACK WEB & APP',
    'AI VIDEO EDITING',
    'MOTION GRAPHICS',
    'GRAPHIC DESIGN',
    'CLOUD & SYSTEM BUILDER',
    'RUST & NEXT.JS',
    'A BOY WITH PALUGADA',
  ],
  hero: {
    topRight: 'Kenalan Yuk · 2026',
    focusLabel: 'Fokus:',
    roles: [
      'Full-Stack Web & App Developer',
      'AI Social Media Video Editor',
      'Graphic Designer & Visual Storyteller',
      'Cloud & Internal System Builder',
      'IT Project & Event Coordinator',
    ],
    headlineIntro:
      'Hai, kenalin aku Evid — lulusan Sistem Informasi yang sehari-hari ngoding web & aplikasi, sekaligus ngedit konten video buat media sosial.',
    bio: 'Aku tipe yang senang ngerjain ide sampai beneran jalan—dari bikin sistem kerja, company profile bisnis, sampai nge-cut video Reels & animasi. Baik kamu lagi cari partner proyek atau kandidat buat timmu, santai aja kenalan lebih dekat di sini.',
    highlightsTitle: 'Cerita Singkatku · Tap Buat Kenalan',
    highlightsCount: '8 Bagian',
    highlightLabels: ['Kenalan', 'Karya', 'Video', 'Web', 'Ngobrol'],
    ctaStory: 'Kenalan Cepat',
    ctaBooking: 'Booking Paket',
    ctaCv: 'CV 2026',
    socialLabel: 'Temukan aku di',
    portraitHintHalftone: 'Geser kursor di potret',
    portraitHintPhoto: 'Potret Studio Asli',
    portraitBtnMatrix: 'Dot-Matrix',
    portraitBtnPhoto: 'Foto',
    portraitCaption: 'Developer · Video Editor · Graphic Designer',
    metrics: [
      { label: 'Desain Udah Terbit', source: 'Star Champs Indonesia' },
      { label: 'Growth @starchamp.id', source: 'Dalam < 1 Tahun' },
      { label: 'Web & App Beneran Live', source: 'GitHub & Vercel' },
      { label: 'IPK S1 Sistem Informasi', source: 'STMIK Kuwera' },
    ],
  },
  craft: {
    eyebrow: '02 · KENAPA PALUGADA? & TECH STACK',
    title: 'Kenapa Aku Banyak Bisanya?',
    introBeforeEconomy: 'Ya karena ',
    introEconomy: 'in this economy',
    introMid:
      ', kalau cuma bisa satu atau dua skill cuma cukup buat menghidupi diri sendiri. Makanya keadaan yang bawa aku buat belajar banyak hal sampai jadi ',
    introPalugada: 'palugada',
    introAfter: '—dan kemampuanku tetap aku tempah terus:',
    hats: [
      { label: 'Photographer', note: 'Event & potret' },
      { label: 'Event Organizer', note: 'Pegang acara & PIC' },
      { label: 'Video Editor', note: 'Reels, TikTok & motion' },
      { label: 'Talent', note: 'Depan kamera oke' },
      { label: 'Programmer', note: 'Web, app & sistem' },
      { label: 'Peer Tutor', note: 'Ngajarin adik-adik belajar' },
      { label: 'Komedian', note: 'Skill pasif biar nggak kaku wkwkwk', passive: true },
    ],
    tracks: [
      {
        badge: 'SISI NGODING-KU',
        trackNum: 'TRACK 01',
        title: 'Dari Web Company Profile Sampai Aplikasi Beneran',
        caption:
          'Suka bikin hal yang beneran dipakai orang: mulai dari landing page bisnis yang cepet dibuka, sistem jadwal klinik terapi, sampai aplikasi desktop.',
        chips: ['Web Company Profile', 'Next.js & React', 'Cloud GCP & Vercel', 'Desktop Rust / Windows'],
        cta: 'Lihat Karya',
      },
      {
        badge: 'SISI KONTEN & AI EDITOR',
        trackNum: 'TRACK 02',
        title: 'Ngedit Video Sosmed yang Enak Ditonton Sampai Habis',
        caption:
          'Workflow AI visual & motion buat Reels, TikTok, dan Shorts—mau pakai talent asli + B-Roll animasi atau full animation, dua-duanya jalan.',
        chips: ['AI Motion Workflow', 'A-Roll + B-Roll Motion', 'Full Animation', 'CapCut & FFmpeg'],
        cta: 'Lihat Ratecard',
      },
    ],
    stackEyebrow: 'FULL TECH STACK & CREATIVE ARSENAL',
    stackTitle: 'Semua Senjata yang Beneran Aku Pakai Sehari-hari',
    stackTabs: {
      all: 'Semua Tools',
      frontend: 'Frontend & Motion',
      backend: 'Backend & Cloud',
      desktop: 'Desktop, Vision & QA',
      creative: 'Video, Design & AI',
    },
  },
  tour: {
    eyebrow: '03 · CARA KERJA BARENG',
    title: 'Kalau Kita Kerja Bareng, Alurnya Kayak Gini.',
    subtitleBefore: 'Scroll aja atau klik angka ',
    subtitleStrong: '01–05',
    subtitleAfter: ' biar kebayang gimana serunya proses dari obrolan awal sampai hasilmu tayang.',
    ctaBooking: 'Mulai Booking & Susun Brief Cepat',
    stepPrefix: 'STEP',
    stations: [
      {
        roomTag: 'OBROLAN AWAL',
        title: 'Ngobrol & Beresin Brief Dulu',
        subtitle:
          'Ceritain aja maumu kayak apa, kasih contoh referensi yang kamu suka, biar kita satu frekuensi dari hari pertama.',
        eta: 'Hari 1',
        deliverables: [
          'Brief video atau web jelas di awal',
          'Sepakati gaya visual & referensi',
          'Kunci paket & target waktu bareng',
        ],
        accentLabel: 'Biar nggak miskom di tengah',
      },
      {
        roomTag: 'GAMBARAN KASAR',
        title: 'Susun Hook, Alur & Kerangka',
        subtitle:
          'Sebelum masuk eksekusi, aku bikin dulu hook 3 detik pertama buat video atau kerangka halaman buat web-nya.',
        eta: 'Hari 1–2',
        deliverables: [
          'Hook & pacing script video AI',
          'Struktur section web yang enak dibaca',
          'Kamu cek dulu, kalau cocok baru gas',
        ],
        accentLabel: 'AI-Assisted Creative Flow',
      },
      {
        roomTag: 'DAPUR PRODUKSI',
        title: 'Eksekusi Coding & AI Editing',
        subtitle:
          'Di sini aku mulai ngoding web-nya sampai responsif di HP, atau ngerakit A-Roll talent + B-Roll animasi / full animation.',
        eta: 'Hari 2–4',
        deliverables: [
          'Web ngebut & rapi di HP maupun laptop',
          'Subtitle rapi, SFX, pacing & motion',
          'Kirim link preview atau draft HD',
        ],
        accentLabel: 'Ngoding + Editing · 1 Orang',
      },
      {
        roomTag: 'CEK BARENG',
        title: 'Gratis 4x Tiket Revisi Minor',
        subtitle:
          'Ada bagian yang masih kurang sreg? Kumpulin aja catatannya per tiket, langsung aku rapihin tanpa drama.',
        eta: 'Hari 4–5',
        deliverables: [
          'Gratis 4x tiket revisi minor',
          'Poles teks, warna, ritme & detail',
          'Aturan minor/mayor terbuka sejak awal',
        ],
        accentLabel: 'Enak & transparan buat dua pihak',
      },
      {
        roomTag: 'SIAP TAYANG',
        title: 'File Final HD & Web Live Online',
        subtitle:
          'Master video langsung siap upload, atau web langsung tayang online lengkap sama akses cPanel / source code-nya.',
        eta: 'Beres!',
        deliverables: [
          'Video final 9:16 / 16:9 bebas watermark',
          'Akses cPanel + hosting 1 thn / source code',
          'Tetap bisa chat kalau ada yang bingung',
        ],
        accentLabel: 'Beres & siap dipakai cari cuan',
      },
    ],
  },
  works: {
    eyebrow: '04 · KARYA NYATA · CODE × KONTEN',
    title: 'Ini yang Beneran Udah Aku Bikin.',
    subtitle:
      'Bukan sekadar pajangan slide—semua di bawah ini bisa kamu klik & buka langsung buat lihat gaya kerjaku.',
    categories: {
      Semua: 'Semua',
      'Web & SaaS': 'Web & SaaS',
      'Creative & Motion': 'Creative & Motion',
      'Company Profile': 'Company Profile',
      'AI & Tools': 'AI & Tools',
    },
    viewDetail: 'Lihat Detail',
    detailShort: 'Detail',
    showLess: 'Tampilkan Lebih Ringkas',
    showAllPrefix: 'Lihat Semua',
    showAllSuffix: 'Proyek Live',
    modalRepo: 'GitHub Repo',
    modalLive: 'Buka Web Live',
    reelsEyebrow: 'SISI DESAIN, REELS & DOKUMENTASI',
    reelsTitle: 'Kalau Mau Lihat Hasil Kontenku, Ini Buktinya',
    reelsGridBadge: '200+ DESAIN · GROWTH +200%',
    reelsVerticalBadge: 'VERTICAL REELS 9:16',
    reelsVerticalSub: 'A-Roll + Subtitle',
    reelsFooterNote:
      'Cuplikan video Reels nyata dengan hook teks cepat, pacing retensi & color grading bersih.',
    reelsItems: [
      { title: 'Anak Yaa.. — Edukasi Terapi' },
      { title: 'Parenting Insight — Sesi Klinik' },
      { title: 'Anak Sering Dibentak — Hook Viral' },
    ],
    eventsItems: [
      { title: 'Buddhist Worship — Stage & Candlelight', role: 'PIC Dokumentasi & Fotografi' },
      { title: 'KLB HIMPSI 2024 — Novotel TangCity', role: 'Koordinator Sistem Informasi & Fotografer' },
      { title: 'PadiCareID — Bangkit Capstone App', role: 'Cloud Computing API Developer' },
      { title: 'Web Konseling Gratis KLB HIMPSI', role: 'Full-Stack Web Registrasi' },
    ],
    projects: {
      'seeyou-babe-photobooth': {
        subtitle: 'Photobooth LDR + Langsung Export Video Vertikal 9:16',
        categoryLabel: 'Creative & Motion',
        summary:
          'Awalnya iseng bikin photobooth split-strip 2×4 buat pasangan LDR—eh sekalian aku tambahin peta jarak kota dan generator video vertikal 9:16 langsung di browser.',
        highlights: [
          'Render animasi rute pesawat + odometer KM langsung lewat HTML5 Canvas & MediaRecorder',
          'Link otomatis hapus dalam 24 jam & foto 7 hari biar privasi tetap aman',
          'Sekalian dibikinin promo film web 30 detik (9:16 & 16:9)',
        ],
      },
      'star-champs': {
        subtitle: 'Web Company Profile — Pusat Terapi Anak',
        categoryLabel: 'Company Profile',
        summary:
          'Website profil resmi tempat aku berkarya sekarang—dirancang hangat, gampang dibaca orang tua dari HP, dan langsung nyambung ke WhatsApp.',
        highlights: [
          'Tampilan ramah orang tua, ringan dibuka di HP maupun laptop',
          'Langsung terhubung ke WhatsApp & akun @starchamp.id',
          'Contoh nyata hasil layanan Jasa Web Company Profile-ku',
        ],
      },
      'evid-skill': {
        subtitle: 'Kumpulan Skill AI, Vision & MCP Andalan (118+ Repo)',
        categoryLabel: 'AI & Tools',
        summary:
          'Alat bantu open-source yang aku rakit sendiri buat nyatuin 118+ repo kerja harian—dari editing video, anti-slop UI, sampai auto-deploy gratis.',
        highlights: [
          '30 Agent Skills siap pakai lintas Windows, Linux & macOS',
          'Bantu ngebutin produksi tanpa ngorbanin kualitas',
          'Punya halaman katalog interaktif sendiri di GitHub Pages',
        ],
      },
      'theracare-parent': {
        subtitle: 'Sistem Pusat Terapi Anak (Dari Skripsi Jadi Produksi)',
        categoryLabel: 'Web & SaaS',
        summary:
          'Mulai dari tugas skripsi, akhirnya dipakai beneran buat ngatur jadwal terapi biar nggak bentrok plus laporan perkembangan anak ke orang tua.',
        highlights: [
          'Dipakai operasional beneran di pusat terapi anak berkebutuhan khusus',
          'Punya 3 portal rapi: Admin, Terapis, dan Orang Tua',
          'Orang tua bisa pantau sesi & perkembangan secara real-time',
        ],
      },
      phantomcast: {
        subtitle: 'Kamera Virtual, Filter AR, VTuber & Pengubah Suara (<25ms)',
        categoryLabel: 'Creative & Motion',
        summary:
          'Aplikasi Windows (.exe) buat kreator & meeting online: bisa "ngilang" pakai gestur tangan, pasang avatar VTuber, sampai ubah suara secara lokal.',
        highlights: [
          '100% jalan lokal di PC tanpa perlu server berbayar',
          'Voice changer DSP super cepet dengan latensi <25ms',
          'Langsung kebaca di Zoom, Google Meet, dan Discord',
        ],
      },
      'outing-sci-2026': {
        subtitle: 'Web Panitia Outing Bandung + Sync Google Sheets',
        categoryLabel: 'Web & SaaS',
        summary:
          'Biar panitia outing nggak pusing buka-tutup banyak file—rundown, kamar, logistik, sampai anggaran semua nyatu dan sinkron otomatis ke Google Sheets.',
        highlights: [
          'Sinkron 2 arah real-time langsung ke Google Sheets API v4',
          'Pembagian akses rapi (Admin, PIC Divisi, Viewer) + bisa di-install kayak app',
          'Lolos 19/19 unit test Vitest & gampang dipakai ulang buat event lain',
        ],
      },
      'sci-dekstop': {
        subtitle: 'Aplikasi Desktop Native Ringan (<50 MB RAM) pakai Rust',
        categoryLabel: 'Creative & Motion',
        summary:
          'Papan catatan desktop plus dock bergaya kartun yang super ringan buat bantu kerja harian staf & guru pendamping di Windows 10/11.',
        highlights: [
          'Dibangun native pakai Rust + Slint UI, jalan 100% offline',
          'Installer 1-klik (.exe) tanpa ribet minta izin Admin',
          'Ada media player & catatan harian lokal yang langsung nempel',
        ],
      },
      'spinyin-lyric': {
        subtitle: 'Lirik Mandarin → Pinyin Offline di Spotify',
        categoryLabel: 'Creative & Motion',
        summary:
          'Sering pengen nyanyi lagu Mandarin di Spotify tapi bingung baca Hanzi-nya? Ekstensi ini langsung munculin Pinyin offline dengan tampilan Liquid Glass.',
        highlights: [
          'Ubah Hanzi jadi Pinyin 100% offline seketika',
          'Sudah masuk Spicetify Marketplace + installer 1 baris Win/Mac/Linux',
          'Bisa pilih mode dua baris atau Pinyin aja',
        ],
      },
      nikahfix: {
        subtitle: 'Undangan Nikah Gaya Netflix + QR Check-in Tamu',
        categoryLabel: 'Company Profile',
        summary:
          'Undangan digital interaktif ala Netflix lengkap sama Admin Studio, kirim link tamu massal via WhatsApp, RSVP, sampai scanner QR pas hari-H.',
        highlights: [
          'Alur cerita sinematik: preloader, episode kisah, galeri, musik & ucapan',
          'Bikin link nama tamu massal + pesan WA otomatis sekali klik',
          'Ada QR unik per tamu dan layar scan buat panitia penerima tamu',
        ],
      },
      'aac-sci': {
        subtitle: 'Papan Komunikasi Suara (TTS) buat Anak Non-Verbal',
        categoryLabel: 'Web & SaaS',
        summary:
          'Salah satu proyek paling bermakna: papan komunikasi web bersuara Bahasa Indonesia biar anak non-verbal lebih gampang nyampein keinginannya.',
        highlights: [
          'Ada Kid Mode layar penuh dikunci PIN 4 digit biar anak nggak salah pencet',
          'Backend PostgreSQL + Drizzle ORM + upload foto kartu sendiri',
          'Orang tua & terapis gampang nambah kosakata baru kapan aja',
        ],
      },
      'lordos-cloud-desktop': {
        subtitle: 'Desktop Virtual 24/7 di Browser + Cloud Firestore',
        categoryLabel: 'AI & Tools',
        summary:
          'Eksperimen bikin ruang kerja ala OS di dalam browser: ada File Manager Cloud Firestore, Code Editor, sampai Terminal yang nyala 24/7 gratis.',
        highlights: [
          'Jalan 24/7 gratis di Vercel Hobby + Firestore Jakarta',
          'Login aman pakai HMAC-SHA256 HttpOnly cookie + mode tamu buat nyoba',
          '6 aplikasi mini nyatu di satu layar browser',
        ],
      },
      'antigravity-telebridge': {
        subtitle: 'Webhook Bot Telegram 24/7 + Simulator Perintah',
        categoryLabel: 'AI & Tools',
        summary:
          'Jembatan bot Telegram serverless tanpa perlu sewa VPS, lengkap sama simulator buat ngetes perintah bot langsung dari browser.',
        highlights: [
          'Verifikasi aman pakai header secret token Telegram resmi',
          'Tes BotFather, pasang webhook & kirim pesan HTML dalam 1 klik',
          'Bisa coba seluruh perintah bot langsung di web-nya',
        ],
      },
      'inventory-starchamps': {
        subtitle: 'Catat Stok Barang Gratis Pakai Google Workspace',
        categoryLabel: 'Web & SaaS',
        summary:
          'Aplikasi inventaris praktis tanpa biaya server bulanan: datanya masuk Google Sheets, foto barang masuk Google Drive, rekap otomatis jadi Google Docs.',
        highlights: [
          'Login 1 klik pakai akun Google tanpa pusing setup database',
          'Upload foto bukti barang langsung tersimpan ke Google Drive',
          'Rekap laporan rapi tinggal cetak lewat Google Docs',
        ],
      },
      ho10memo: {
        subtitle: 'Buku Kenangan Digital — Komunitas Buddhist Worship',
        categoryLabel: 'Company Profile',
        summary:
          'Web apresiasi & galeri kenangan divisi komunitas Buddhist Worship—dibuat super ringan biar enak dibuka bareng-bareng dari HP.',
        highlights: [
          'Arsitektur statis super ngebut tanpa loading berat',
          'Slideshow foto tiap divisi dengan suasana hangat & rapi',
          'Nyaman dibuka langsung dari link grup WhatsApp',
        ],
      },
    },
  },
  ratecard: {
    eyebrow: '05 · RATECARD TERBUKA',
    title: 'Biar Enak di Awal, Ini Harga Paketku.',
    subtitleBefore:
      'Kalau kamu lagi butuh stok video AI atau web company profile, aku taruh angkanya terbuka di sini—semua sudah include ',
    subtitleStrong: 'Gratis 4x Tiket Revisi',
    orderWizardBtn: 'Atur Brief & Pesan',
    directWaTitle: 'Kirim Email langsung',
    categories: {
      video: {
        eyebrow: 'LAYANAN 01 · KONTEN & MOTION',
        title: 'AI Editor Social Media',
        tagline:
          'Lagi butuh stok Reels, TikTok, atau Shorts yang cepet, rapi, dan bikin orang betah nonton? Aku bantuin dari raw footage sampai siap upload.',
        engineNote: 'AI-Assisted Motion & Editing',
        requirement:
          'Syaratnya santai tapi penting: brief di awal harus jelas ya (tujuan, referensi gaya, naskah/footage A-roll kalau pakai talent) · Gratis 4x Tiket Revisi.',
        packages: {
          'video-12': {
            id: 'video-12',
            name: 'Paket 12 Video Konten',
            badge: 'PALING HEMAT',
            priceNote: 'Jatuhnya ~Rp 133rb / video · hemat Rp 620rb',
            whatsappLabel: 'Paket 12 Video Konten (AI Editor Social Media)',
            highlights: [
              '12 video konten siap upload (TikTok / Reels / Shorts)',
              'Bebas pilih: A-Roll Real Talent + B-Roll Animation, ATAU Full Animation',
              'Workflow AI visual, motion graphics, subtitle rapi & pacing retensi',
              'Gratis 4x Tiket Revisi (minor)',
              'Syarat: brief konten jelas dulu sebelum mulai produksi',
            ],
          },
          'video-1': {
            id: 'video-1',
            name: 'Paket Satuan (1 Video)',
            badge: 'COBA DULU',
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
        },
      },
      web: {
        eyebrow: 'LAYANAN 02 · WEBSITE BISNIS',
        title: 'Jasa Web Company Profile',
        tagline:
          'Pengen bisnis, klinik, atau komunitasmu kelihatan lebih niat & gampang dipercaya klien baru? Aku bikinin web-nya yang ngebut di HP.',
        requirement:
          'Sudah responsif di HP & laptop + tombol WhatsApp langsung nyambung · Gratis 4x Tiket Revisi.',
        packages: {
          'web-basic': {
            id: 'web-basic',
            name: 'Basic Package (Terima Beres)',
            badge: 'REKOMENDASI',
            priceNote: '+ cPanel sederhana & Include Hosting 1 Tahun',
            whatsappLabel: 'Basic Package Web Company Profile (+ cPanel & Hosting 1 Tahun)',
            highlights: [
              'Website Company Profile modern & rapi di HP maupun desktop',
              'Dapat cPanel sederhana buat kelola kebutuhan dasar',
              'Sudah include Hosting aktif 1 Tahun (tinggal pakai, langsung online)',
              'Tombol WhatsApp, peta lokasi & link sosmed langsung nyambung',
              'Gratis 4x Tiket Revisi (minor)',
            ],
          },
          'web-source': {
            id: 'web-source',
            name: 'Source Code Only',
            badge: 'HOSTING SENDIRI',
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
        },
      },
    },
    revisionEyebrow: 'BIAR SAMA-SAMA NYAMAN · ATURAN REVISI',
    revisionTitle: 'Sekalian Aku Jelasin Bedanya Revisi Minor & Mayor',
    ticketRule:
      'Biar sama-sama enak: 1 Tiket Revisi = 1 kali daftar koreksi yang dikumpulin sekaligus ya, bukan chat satu-satu tiap menit.',
    tabVideo: 'Contoh Layanan Video',
    tabWeb: 'Contoh Layanan Web',
    minorTitle: 'Revisi Minor',
    minorSubtitle: 'Gratis dalam kuota 4x Tiket Revisi kamu',
    minorSummary:
      'Polesan ringan yang nggak ngerombak konsep utama atau brief awal yang udah kita sepakati.',
    minorVideo: [
      'Benerin typo teks, caption, atau geser posisi/ukuran subtitle',
      'Naik-turunin volume BGM, sound effect, atau potong tipis pacing biar makin pas',
      'Ganti warna aksen teks, tukar 1–2 klip B-roll ringan, atau geser logo',
    ],
    minorWeb: [
      'Ganti teks copywriting, jam buka, harga, atau nomor WhatsApp/sosmed',
      'Tukar foto, logo, atau banner di slot yang sudah ada',
      'Sesuaiin warna tombol, ukuran huruf, atau jarak spasi tipis',
    ],
    majorTitle: 'Revisi Mayor',
    majorSubtitle: 'Di luar kuota gratis (kita obrolin penyesuaian biayanya dulu)',
    majorSummary:
      'Perubahan besar yang ngubah total arah konsep atau nambah fitur di luar kesepakatan brief awal.',
    majorVideo: [
      'Ganti total konsep cerita, gaya visual, atau rekam ulang naskah/voice-over dari nol',
      'Nambah durasi lewat dari batas paket (> 3 menit buat paket satuan)',
      'Ganti seluruh rekaman A-roll setelah video selesai dirender',
    ],
    majorWeb: [
      'Rombak total struktur layout atau ganti tema halaman dari awal',
      'Nambah halaman/fitur besar di luar company profile (toko online, payment gateway, login multi-role)',
      'Ubah arsitektur database atau sambungin sistem pihak ketiga baru',
    ],
    steps: [
      { title: 'Brief Jelas', desc: 'Ngobrol tujuan, referensi & aset' },
      { title: 'Konsep', desc: 'Cek hook video / kerangka web' },
      { title: 'Produksi', desc: 'Gas ngoding / AI editing' },
      { title: 'Revisi', desc: 'Gratis maks. 4x tiket minor' },
      { title: 'Tayang!', desc: 'Serah terima file / web online' },
    ],
  },
  career: {
    eyebrow: '06 · CERITA PERJALANANKU',
    title: 'Dari Freelance Kuliah Sampai Sekarang (2022–2026)',
    downloadCvBtn: 'Ambil CV Lengkapku (PDF)',
    certsTitle: 'Bekal Sertifikasi',
    partnersEyebrow: 'PERNAH BARENG-BARENG',
    partnersTitle: 'Client & Partner',
    bubbleText: 'Hello, Future Partner!',
    bubbleDesc:
      'Lagi cari partner buat proyek web/konten atau lagi buka lowongan buat timmu? Yuk ngobrol santai dulu!',
    timeline: [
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
    ],
  },
  contact: {
    eyebrow: '07 · YUK NGOBROL DULU',
    title: 'WORK WITH ME.',
    subtitle:
      'Nggak harus langsung deal kok—mau tanya-tanya paket video AI, bikin web company profile, atau ajak ngobrol soal posisi di timmu, pintu selalu kebuka.',
    fastResponse: 'Respon cepat lewat Email & LinkedIn',
    whatsappLabel: 'Kirim Email',
    copyEmailLabel: 'Salin Email',
    copiedLabel: 'Email Disalin!',
    openWizardBtn: 'Buka Booking Wizard',
    cvBtn: 'LinkedIn',
    canvaBtn: 'Deck Canva Asli',
    formEyebrow: 'TULIS PESAN SINGKAT',
    formTitle: 'Ceritain Aja Maumu, Langsung Kirim ke Email',
    labelName: 'Namamu / Brand / Tim',
    placeholderName: 'Contoh: Budi — Kopi Nusantara / HR PT Maju',
    labelService: 'Mau Ngobrolin Apa?',
    serviceOptions: [
      {
        value: 'AI Editor Social Media — Paket 12 Video (Rp 1,6jt)',
        label: 'AI Editor Social Media — 12 Video (Rp 1.600.000)',
      },
      {
        value: 'AI Editor Social Media — Satuan 1 Video (Rp 185rb)',
        label: 'AI Editor Social Media — 1 Video Max 3 Mnt (Rp 185.000)',
      },
      {
        value: 'Jasa Web Company Profile — Basic + Hosting 1 Thn (Rp 500rb)',
        label: 'Web Company Profile — Basic + cPanel & Hosting 1 Thn (Rp 500.000)',
      },
      {
        value: 'Jasa Web Company Profile — Source Code Only (Rp 300rb)',
        label: 'Web Company Profile — Source Code Only (Rp 300.000)',
      },
      {
        value: 'Rekrutmen Full-Time / Kolaborasi Custom App',
        label: 'Rekrutmen Full-Time / Ajak Gabung Tim / Custom App',
      },
    ],
    labelMessage: 'Cerita Singkat / Brief Awal',
    placeholderMessage:
      'Santai aja, tulis konsep singkat, target waktu, atau info peran yang lagi dicari...',
    submitBtn: 'Kirim Brief ke Email',
    footerHosted: 'Hosted on Vercel.',
    footerStory: 'Putar Cerita Singkat',
    footerTop: 'Kembali ke Atas ↑',
  },
  wizard: {
    badge: 'BOOKING STUDIO',
    title: 'Yuk Susun Paket & Brief-mu',
    subtitle:
      'Pilih paket, atur format, terus tinggal kirim tiket ringkasnya ke email-ku biar langsung nyambung.',
    steps: ['Pilih Layanan', 'Paket & Format', 'Brief Singkat', 'Tiket Order'],
    estimateLabel: 'Estimasi Paket Pilihanmu',
    guaranteeLabel: 'Gratis 4x Tiket Revisi Minor',
    stepPrefix: 'LANGKAH',
    step0Title: 'Lagi butuh dibantuin yang mana nih?',
    step0Subtitle: 'Pilih dulu salah satu layanan di bawah, nanti kita lanjut pilih paketnya.',
    startsFrom: 'Mulai',
    step1TitlePrefix: 'Pilih Paket',
    videoFormatPrompt: 'Pilih Gaya Produksi Video yang Kamu Mau:',
    videoFormats: [
      'A-Roll Real Talent + B-Roll Animation',
      'Full Animation (Motion & AI Visual)',
    ],
    step2Title: 'Isi Brief Singkat & Target Tayang',
    step2Subtitle:
      'Brief yang jelas sejak awal menjaga proses cepat & menghemat kuota 4x tiket revisi minor.',
    labelClient: 'Nama / Brand Kamu',
    placeholderClient: 'Contoh: Dina — Studio Kopi',
    labelTimeline: 'Target Tayang',
    timelines: [
      'Secepatnya (3–5 hari)',
      'Minggu ini',
      'Bulan ini / Jadwal rutin',
      'Fleksibel · Diskusi dulu',
    ],
    labelBrief: 'Ringkasan Brief / Referensi Gaya',
    placeholderBriefVideo:
      'Contoh: 12 Reels edukasi produk skincare, footage A-roll talent sudah ada, mau B-roll animasi & subtitle cepat.',
    placeholderBriefWeb:
      'Contoh: Web company profile klinik fisioterapi, 5 section + tombol kontak + peta lokasi.',
    step3Title: 'Tiket Booking Siap Dikirim',
    step3Subtitle:
      'Cek kembali ringkasan paketmu, lalu klik tombol di bawah untuk langsung kirim ke email Evid.',
    ticketHeader: 'RINGKASAN TIKET ORDER · @EPIDOEY',
    fieldService: 'Layanan',
    fieldPackage: 'Paket',
    fieldFormatVideo: 'Format Video',
    fieldFormatWeb: 'Deliverable',
    fieldClient: 'Klien & Target',
    fieldBrief: 'Ringkasan Brief',
    defaultClient: 'Calon Klien',
    defaultBrief: 'Akan didiskusikan detailnya langsung lewat email.',
    backBtn: 'Kembali',
    nextBtn: 'Lanjut',
    sendWaBtn: 'Kirim Tiket via Email',
    footerGuarantee: 'Gratis 4x Tiket Revisi',
  },
  story: {
    replyPlaceholder: 'Kirim pesan singkat ke email @epidoey...',
    dualDevTitle: 'Web & App Dev',
    dualDevSub: 'Next.js · Cloud · Rust',
    dualEditTitle: 'AI Video Editor',
    dualEditSub: 'Motion · Reels · TikTok',
    video12Name: 'Paket 12 Video',
    video12Sub: 'A-Roll Real Talent + B-Roll Animasi / Full Animasi · Gratis 4x Revisi',
    video1Name: 'Satuan 1 Video',
    video1Sub: 'Durasi max 3 menit · Brief jelas · Gratis 4x Tiket Revisi',
    videoWaCta: 'Tanya Slot Editing via Email',
    webBasicName: 'Basic All-In',
    webBasicSub: '+ cPanel sederhana & Include Hosting 1 Tahun · Gratis 4x Revisi',
    webSourceName: 'Source Code Only',
    webSourceSub: 'Full source code rapi siap deploy mandiri · Gratis 4x Revisi',
    webWaCta: 'Order Web via Email',
    ctaWaPrefix: 'Kirim Email',
    ctaCvBtn: 'Kunjungi LinkedIn',
    ctaBackWeb: 'Lihat Web Lengkap',
    slides: [
      {
        ringLabel: 'Kenalan',
        timeLabel: 'Baru saja',
        kicker: 'HAI! KENALIN AKU · 黄玉金',
        title: 'Evid Wijaya',
        subtitle:
          'Full-Stack Developer yang juga aktif jadi AI Social Media Video Editor dari Tangerang. Salam kenal!',
      },
      {
        ringLabel: 'Palugada',
        timeLabel: '2m',
        kicker: 'KENAPA AKU BANYAK BISANYA?',
        title: 'In This Economy, Jadi Palugada!',
        subtitle:
          'Photographer, EO, editor, talent, programmer, peer tutor buat adik-adik, sampai komedian (skill pasif biar nggak kaku wkwkwk).',
      },
      {
        ringLabel: 'Angka',
        timeLabel: '5m',
        kicker: 'BIAR NGGAK CUMA KATANYA',
        title: 'Jejak Nyata 2022–2026',
        subtitle: 'Semua angka asli dari kerjaan harian & repo live—nggak ada yang dikarang.',
      },
      {
        ringLabel: 'Karya',
        timeLabel: '12m',
        kicker: 'BENERAN LIVE DI WEB',
        title: '14+ Karya yang Udah Jalan',
        subtitle: 'Dari photobooth LDR, sistem klinik terapi TheraCare, sampai aplikasi desktop Rust.',
      },
      {
        ringLabel: 'Video',
        timeLabel: '18m',
        kicker: 'RATECARD · VIDEO & MOTION',
        title: 'Butuh Edit Video Sosmed?',
        subtitle:
          '12 Video Rp 1,6jt atau satuan Rp 185rb (max 3 mnt). A-Roll + B-Roll Animasi / Full Animasi.',
      },
      {
        ringLabel: 'Web',
        timeLabel: '24m',
        kicker: 'RATECARD · COMPANY PROFILE',
        title: 'Atau Mau Bikin Web Bisnis?',
        subtitle:
          'Basic Rp 500rb (+ cPanel sederhana & Hosting 1 Tahun) atau Source Code Rp 300rb. Gratis 4x revisi.',
      },
      {
        ringLabel: 'Cerita',
        timeLabel: '1j',
        kicker: 'PERJALANAN SINGKAT',
        title: 'Star Champs, Bangkit & HIMPSI',
        subtitle: 'Dari freelance kuliah, Ketua BEM, Cloud Cohort 464 jam, sampai bangun sistem full-time.',
      },
      {
        ringLabel: 'Ngobrol',
        timeLabel: 'Aktif',
        kicker: 'PROYEK ATAU REKRUTMEN · TERBUKA',
        title: 'Yuk Ngobrol Dulu!',
        subtitle:
          'Lagi cari partner konten/web atau kandidat buat timmu? Kirim email santai atau sapa langsung lewat LinkedIn.',
      },
    ],
  },
}
