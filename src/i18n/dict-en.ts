import type { TranslationDictionary } from './schema'

export const DICT_EN: TranslationDictionary = {
  nav: {
    subtitle: 'Dev × AI Editor',
    storyBtn: 'Quick Intro',
    bookingBtn: 'Book Now',
    cvBtn: 'CV',
    downloadCvFull: 'Download CV PDF',
    bookingFull: 'Book a Package',
  },
  chapters: {
    hero: 'Intro',
    craft: 'Stack',
    tour: 'Process',
    works: 'Works',
    ratecard: 'Ratecard',
    career: 'Journey',
    contact: 'Talk',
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
    topRight: 'Nice to Meet You · 2026',
    focusLabel: 'Focus:',
    roles: [
      'Full-Stack Web & App Developer',
      'AI Social Media Video Editor',
      'Graphic Designer & Visual Storyteller',
      'Cloud & Internal System Builder',
      'IT Project & Event Coordinator',
    ],
    headlineIntro:
      "Hey, I'm Evid — an Information Systems grad who builds real web apps by day and edits punchy social media videos by night.",
    bio: "I love taking ideas all the way until they actually ship—from internal work tools and business websites to Reels and motion edits. Whether you're looking for a project partner or someone who can jump straight into your team, feel free to get to know me here.",
    highlightsTitle: 'My Quick Intro · Tap to Explore',
    highlightsCount: '8 Parts',
    highlightLabels: ['Meet Me', 'Works', 'Video', 'Web', 'Chat'],
    ctaStory: 'Quick Intro',
    ctaBooking: 'Book Package',
    ctaCv: 'CV 2026',
    portraitHintHalftone: 'Move cursor over portrait',
    portraitHintPhoto: 'Original Studio Portrait',
    portraitBtnMatrix: 'Dot-Matrix',
    portraitBtnPhoto: 'Photo',
    portraitCaption: 'Developer · Video Editor · Graphic Designer',
    metrics: [
      { label: 'Published Designs', source: 'Star Champs Indonesia' },
      { label: 'Growth @starchamp.id', source: 'In < 1 Year' },
      { label: 'Live Shipped Apps', source: 'GitHub & Vercel' },
      { label: 'Information Systems GPA', source: 'STMIK Kuwera' },
    ],
  },
  craft: {
    eyebrow: '02 · WHY ALL-IN-ONE? & TECH STACK',
    title: 'Why Do I Wear So Many Hats?',
    introBeforeEconomy: 'Honestly? Because ',
    introEconomy: 'in this economy',
    introMid:
      ', having just one or two skills barely covers yourself. Life pushed me to learn a bit of everything until I became a true ',
    introPalugada: 'palugada (jack-of-all-trades)',
    introAfter: '—and I keep sharpening every single one of them:',
    hats: [
      { label: 'Photographer', note: 'Events & portraits' },
      { label: 'Event Organizer', note: 'PIC & event ops' },
      { label: 'Video Editor', note: 'Reels, TikTok & motion' },
      { label: 'On-Cam Talent', note: 'Camera-ready' },
      { label: 'Programmer', note: 'Web, apps & systems' },
      { label: 'Peer Tutor', note: 'Helping younger students learn' },
      { label: 'Comedian', note: 'Passive skill so work never feels stiff haha', passive: true },
    ],
    tracks: [
      {
        badge: 'MY CODING SIDE',
        trackNum: 'TRACK 01',
        title: 'From Business Websites to Real Production Apps',
        caption:
          'I love building software people actually use every day: snappy company profiles, clinic scheduling platforms, and lightweight desktop tools.',
        chips: ['Company Profile Web', 'Next.js & React', 'Cloud GCP & Vercel', 'Desktop Rust / Windows'],
        cta: 'See Works',
      },
      {
        badge: 'MY CONTENT & AI EDITING SIDE',
        trackNum: 'TRACK 02',
        title: 'Social Videos People Actually Watch Till the End',
        caption:
          'AI-assisted visual & motion workflow for Reels, TikTok, and Shorts—real talent A-Roll + animated B-Roll, or full animation, your call.',
        chips: ['AI Motion Workflow', 'A-Roll + B-Roll Motion', 'Full Animation', 'CapCut & FFmpeg'],
        cta: 'See Ratecard',
      },
    ],
    stackEyebrow: 'FULL TECH STACK & CREATIVE ARSENAL',
    stackTitle: 'Every Tool I Actually Use Day-to-Day',
    stackTabs: {
      all: 'All Tools',
      frontend: 'Frontend & Motion',
      backend: 'Backend & Cloud',
      desktop: 'Desktop, Vision & QA',
      creative: 'Video, Design & AI',
    },
  },
  tour: {
    eyebrow: '03 · HOW WE WORK TOGETHER',
    title: "Here's How Smoothly Our Project Flows.",
    subtitleBefore: 'Scroll down or click ',
    subtitleStrong: '01–05',
    subtitleAfter: ' to see what working together looks like from first chat to launch day.',
    ctaBooking: 'Start Booking & Draft a Quick Brief',
    stepPrefix: 'STEP',
    stations: [
      {
        roomTag: 'FIRST CHAT',
        title: 'Chat & Nail Down a Clear Brief',
        subtitle:
          "Tell me what you're aiming for and share references you like so we're on the exact same page from day one.",
        eta: 'Day 1',
        deliverables: [
          'Clear video or website brief upfront',
          'Align on visual tone & references',
          'Lock package scope & target timeline',
        ],
        accentLabel: 'Zero guesswork later',
      },
      {
        roomTag: 'ROUGH BLUEPRINT',
        title: 'Craft the Hook, Flow & Wireframe',
        subtitle:
          'Before diving into heavy production, I sketch the opening 3-second video hook or page layout for your quick nod.',
        eta: 'Day 1–2',
        deliverables: [
          'Retention hook & video pacing script',
          'Clean mobile-first web section structure',
          'Quick approval before full build',
        ],
        accentLabel: 'AI-Assisted Creative Flow',
      },
      {
        roomTag: 'PRODUCTION LAB',
        title: 'Code Build & AI Video Editing',
        subtitle:
          'Time to build: responsive web coding or editing A-Roll talent + animated B-Roll / full motion animation.',
        eta: 'Day 2–4',
        deliverables: [
          'Fast, mobile-ready & SEO-friendly web',
          'Clean subtitles, SFX, pacing & motion',
          'Staging link or HD preview draft',
        ],
        accentLabel: 'Code + Edit · One Creator',
      },
      {
        roomTag: 'QUALITY CHECK',
        title: 'Free 4x Minor Revision Tickets',
        subtitle:
          'Spot something you want tweaked? Bundle your notes per ticket and I will polish it cleanly with zero drama.',
        eta: 'Day 4–5',
        deliverables: [
          '4x free minor revision tickets included',
          'Fine-tune copy, colors, pacing & details',
          'Clear minor vs major rules upfront',
        ],
        accentLabel: 'Fair & transparent for both sides',
      },
      {
        roomTag: 'LAUNCH GATE',
        title: 'Final HD Export & Live Handover',
        subtitle:
          'Watermark-free video ready to post, or your website live online with full cPanel / source code handover.',
        eta: 'Done!',
        deliverables: [
          'Final 9:16 / 16:9 HD video files',
          'cPanel + 1-year hosting / full source code',
          'Post-handover chat support if needed',
        ],
        accentLabel: 'Ready to ship & convert',
      },
    ],
  },
  works: {
    eyebrow: '04 · REAL SHIPPED WORKS · CODE × CONTENT',
    title: "Stuff I've Actually Built & Shipped.",
    subtitle:
      'Not slide mockups—every item below is live and clickable so you can see my actual craft.',
    categories: {
      Semua: 'All',
      'Web & SaaS': 'Web & SaaS',
      'Creative & Motion': 'Creative & Motion',
      'Company Profile': 'Company Profile',
      'AI & Tools': 'AI & Tools',
    },
    viewDetail: 'View Details',
    detailShort: 'Details',
    showLess: 'Show Fewer',
    showAllPrefix: 'View All',
    showAllSuffix: 'Live Projects',
    modalRepo: 'GitHub Repo',
    modalLive: 'Open Live Site',
    reelsEyebrow: 'DESIGN, REELS & EVENT DOCUMENTATION',
    reelsTitle: 'Want to See My Content Side? Here Is the Proof',
    reelsGridBadge: '200+ DESIGNS · +200% GROWTH',
    reelsVerticalBadge: 'VERTICAL REELS 9:16',
    reelsVerticalSub: 'A-Roll + Subtitles',
    reelsFooterNote:
      'Real vertical Reels edited with punchy text hooks, snappy pacing & clean color grading.',
    reelsItems: [
      { title: 'Kids Therapy Tips — Educational Reel' },
      { title: 'Parenting Insight — Clinic Session' },
      { title: 'When Kids Get Yelled At — Viral Hook' },
    ],
    eventsItems: [
      { title: 'Buddhist Worship — Stage & Candlelight', role: 'Documentation PIC & Photographer' },
      { title: 'KLB HIMPSI 2024 — Novotel TangCity', role: 'Info Systems Coordinator & Photographer' },
      { title: 'PadiCareID — Bangkit Capstone App', role: 'Cloud Computing API Developer' },
      { title: 'KLB HIMPSI Free Counseling Web App', role: 'Full-Stack Registration Portal' },
    ],
    projects: {
      'seeyou-babe-photobooth': {
        subtitle: 'LDR Split-Strip Photobooth + Browser 9:16 Video Export',
        categoryLabel: 'Creative & Motion',
        summary:
          'Started as a playful 2×4 split-strip photobooth for long-distance couples—then I added city distance mapping and an in-browser 9:16 video generator.',
        highlights: [
          'Renders animated flight paths + KM odometer right via HTML5 Canvas & MediaRecorder',
          'Auto-expires invite links in 24h & photos in 7 days for privacy',
          'Includes a 30-second web promo film (9:16 & 16:9)',
        ],
      },
      'star-champs': {
        subtitle: 'Company Profile Website — Special Needs Therapy Center',
        categoryLabel: 'Company Profile',
        summary:
          'Official website for the therapy center where I work—warm, easy for parents to browse on mobile, and wired directly to WhatsApp.',
        highlights: [
          'Parent-friendly layout built mobile-first for fast loading',
          'Direct WhatsApp CTA & @starchamp.id social integration',
          'Live reference example of my Web Company Profile service',
        ],
      },
      'evid-skill': {
        subtitle: 'Personal AI Skill, Vision & MCP Orchestrator (118+ Repos)',
        categoryLabel: 'AI & Tools',
        summary:
          'An open-source toolkit I assembled uniting 118+ verified repos for video editing, anti-slop UI craft, SWE, and zero-cost auto-deploy.',
        highlights: [
          '30 ready-to-use Agent Skills across Windows, Linux & macOS',
          'Speeds up daily engineering & content workflows cleanly',
          'Interactive web catalog published on GitHub Pages',
        ],
      },
      'theracare-parent': {
        subtitle: 'Integrated Therapy Center SaaS (Thesis to Production)',
        categoryLabel: 'Web & SaaS',
        summary:
          'Born as my undergraduate thesis and now running in real daily clinic ops—clash-free therapy scheduling plus real-time child progress portals.',
        highlights: [
          'Actively used in daily special-needs therapy center operations',
          'Dedicated multi-role portals for Admins, Therapists, and Parents',
          'Live session tracking & periodic progress reporting',
        ],
      },
      phantomcast: {
        subtitle: 'Virtual Camera, AR Filters, VTuber & Voice DSP (<25ms)',
        categoryLabel: 'Creative & Motion',
        summary:
          'Local Windows (.exe) studio for creators & online calls: hand-gesture vanish mode, 3D/2D VTuber avatars, and real-time voice changer.',
        highlights: [
          'Runs 100% locally on PC with zero cloud fees',
          'Low-latency DSP voice changer (<25ms)',
          'Plugs right into Zoom, Google Meet, and Discord',
        ],
      },
      'outing-sci-2026': {
        subtitle: 'Company Event Command Center + 2-Way Google Sheets Sync',
        categoryLabel: 'Web & SaaS',
        summary:
          'Built so event committees stop juggling messy spreadsheets—rundowns, room lists, logistics, and budgets sync live with Google Sheets.',
        highlights: [
          'Real-time 2-way sync powered by Google Sheets API v4',
          'Role-based access (Admin, Division PIC, Viewer) + installable PWA',
          '19/19 Vitest unit tests passing & reusable blueprint',
        ],
      },
      'sci-dekstop': {
        subtitle: 'Lightweight Native Windows Pegboard & Dock (<50 MB RAM)',
        categoryLabel: 'Creative & Motion',
        summary:
          'A playful offline desktop pegboard and cartoon dock built in native Rust to simplify daily work for therapy staff on Windows 10/11.',
        highlights: [
          'Native Rust + Slint UI running 100% offline under 50 MB RAM',
          '1-click (.exe) user installer requiring zero Admin rights',
          'Built-in local notes & desktop media player',
        ],
      },
      'spinyin-lyric': {
        subtitle: 'Offline Mandarin → Pinyin Lyrics Stage for Spotify',
        categoryLabel: 'Creative & Motion',
        summary:
          'Love singing Mandarin songs on Spotify without tripping over Hanzi? This Spicetify extension renders instant offline Pinyin in a Liquid Glass stage.',
        highlights: [
          '100% offline Hanzi-to-Pinyin conversion',
          'Listed on Spicetify Marketplace + 1-line Win/Mac/Linux installer',
          'Supports dual-line or Pinyin-only real-time stage',
        ],
      },
      nikahfix: {
        subtitle: 'Netflix-Style Digital Wedding Invite + Guest QR Scanner',
        categoryLabel: 'Company Profile',
        summary:
          'Cinematic Netflix-inspired digital invitation packed with an Admin Studio, bulk WhatsApp invite links, RSVP, and wedding-day QR check-in.',
        highlights: [
          'Cinematic flow: preloader, story episodes, gallery, music & wishes',
          'Bulk personalized guest link generator + WhatsApp message template',
          'Unique QR code per guest & live check-in scanner',
        ],
      },
      'aac-sci': {
        subtitle: 'Web Voice Communication Board (TTS) for Non-Verbal Kids',
        categoryLabel: 'Web & SaaS',
        summary:
          'One of my most meaningful builds: an Indonesian text-to-speech PWA helping non-verbal children speak up and share what they need.',
        highlights: [
          'Fullscreen Kid Mode locked by 4-digit PIN + long-press exit',
          'PostgreSQL + Drizzle ORM backend with custom card photo uploads',
          'Parents & therapists can add custom vocabulary cards anytime',
        ],
      },
      'lordos-cloud-desktop': {
        subtitle: '24/7 Browser Virtual Desktop + Cloud Firestore',
        categoryLabel: 'AI & Tools',
        summary:
          'An OS-style workspace right inside your browser featuring a Cloud Firestore file manager, code editor, and terminal running 24/7 free.',
        highlights: [
          'Runs 24/7 at $0 on Vercel Hobby + Firestore Jakarta',
          'Secure HMAC-SHA256 HttpOnly sessions + instant guest mode',
          '6 mini desktop apps unified in one browser window',
        ],
      },
      'antigravity-telebridge': {
        subtitle: '24/7 Serverless Telegram Bot Webhook & Command Studio',
        categoryLabel: 'AI & Tools',
        summary:
          'A VPS-free Telegram webhook bridge with an interactive browser command simulator to test bot workflows on the fly.',
        highlights: [
          'Verified via official Telegram secret-token webhook header',
          '1-click BotFather verification, setWebhook & HTML test dispatch',
          'Interactive live simulator for all bot commands',
        ],
      },
      'inventory-starchamps': {
        subtitle: 'Zero-Server Inventory Tracker via Google Workspace',
        categoryLabel: 'Web & SaaS',
        summary:
          'Practical business inventory with zero monthly database bills: records live in Google Sheets, item photos stream to Drive, reports export to Docs.',
        highlights: [
          '1-click Google sign-in without complex database setup',
          'Direct photo proof upload to Google Drive',
          'Auto-formatted printable recaps in Google Docs',
        ],
      },
      ho10memo: {
        subtitle: 'Digital Memory Book — Buddhist Worship Community',
        categoryLabel: 'Company Profile',
        summary:
          'Lightweight community appreciation gallery & slideshow built so every division member can open and relive moments right from WhatsApp.',
        highlights: [
          'Ultra-light static build with instant mobile load',
          'Warm editorial photo slideshow per division',
          'Zero bloat, ready to share straight from mobile',
        ],
      },
    },
  },
  ratecard: {
    eyebrow: '05 · TRANSPARENT RATECARD',
    title: "Upfront Pricing, So There's Zero Awkwardness.",
    subtitleBefore:
      'Need consistent social media videos or a clean company profile website? Here are my exact rates—every package includes ',
    subtitleStrong: 'Free 4x Revision Tickets',
    orderWizardBtn: 'Customize & Order',
    directWaTitle: 'Direct WhatsApp chat',
    categories: {
      video: {
        eyebrow: 'SERVICE 01 · CONTENT & MOTION',
        title: 'AI Social Media Video Editor',
        tagline:
          'Need snappy Reels, TikTok, or Shorts that keep viewers hooked? I handle everything from raw footage to upload-ready edits.',
        engineNote: 'AI-Assisted Motion & Editing',
        requirement:
          'One simple rule: please share a clear brief upfront (goal, style refs, script/A-roll footage if using talent) · Free 4x Revision Tickets.',
        packages: {
          'video-12': {
            id: 'video-12',
            name: '12-Video Content Bundle',
            badge: 'BEST VALUE',
            priceNote: '~Rp 133k / video · save Rp 620k',
            whatsappLabel: '12-Video Content Bundle (AI Social Media Video Editor)',
            highlights: [
              '12 ready-to-post videos (TikTok / Reels / Shorts)',
              'Your pick: Real Talent A-Roll + Animated B-Roll, OR Full Animation',
              'AI-assisted visual workflow, motion graphics, crisp subtitles & pacing',
              'Free 4x Revision Tickets (minor)',
              'Requirement: clear content brief before production starts',
            ],
          },
          'video-1': {
            id: 'video-1',
            name: 'Single Video (1 Video)',
            badge: 'TRY FIRST',
            priceNote: 'Max 3 minutes duration / video',
            whatsappLabel: 'Single Video Package (AI Social Media Video Editor)',
            highlights: [
              '1 video up to 3 minutes max (great for trying out my editing style)',
              'Supports Real Talent A-Roll + Animated B-Roll or Full Animation',
              'Includes retention pacing, clean captions, SFX & modern transitions',
              'Free 4x Revision Tickets (minor)',
              'Requirement: clear brief before editing begins',
            ],
          },
        },
      },
      web: {
        eyebrow: 'SERVICE 02 · BUSINESS WEBSITE',
        title: 'Company Profile Website Service',
        tagline:
          'Want your business, clinic, or community to earn instant trust online? I build fast, mobile-first websites ready to convert visitors.',
        requirement:
          'Responsive on mobile & desktop + direct WhatsApp button included · Free 4x Revision Tickets.',
        packages: {
          'web-basic': {
            id: 'web-basic',
            name: 'Basic Package (All-In)',
            badge: 'RECOMMENDED',
            priceNote: '+ Simple cPanel & 1-Year Hosting Included',
            whatsappLabel: 'Basic Package Company Profile Web (+ cPanel & 1-Year Hosting)',
            highlights: [
              'Modern, responsive Company Profile website (mobile & desktop)',
              'Includes simple cPanel for basic site management',
              '1 Year of active Hosting included (turnkey & ready online)',
              'Direct WhatsApp CTA, Google Maps & social media links',
              'Free 4x Revision Tickets (minor)',
            ],
          },
          'web-source': {
            id: 'web-source',
            name: 'Source Code Only',
            badge: 'SELF-HOST',
            priceNote: 'Clean full source code ready to deploy yourself',
            whatsappLabel: 'Source Code Only Company Profile Website',
            highlights: [
              'Clean, well-structured full source code easy to maintain',
              'Fast, mobile-friendly layout across all devices',
              'Short walkthrough guide to deploy on Vercel or your own cPanel',
              'Zero ongoing monthly subscription fees',
              'Free 4x Revision Tickets (minor)',
            ],
          },
        },
      },
    },
    revisionEyebrow: 'CLEAR & FAIR · REVISION GUIDE',
    revisionTitle: 'Minor vs Major Revisions Explained Simply',
    ticketRule:
      'To keep things smooth: 1 Revision Ticket = 1 consolidated list of notes sent together, rather than separate one-line messages.',
    tabVideo: 'Video Examples',
    tabWeb: 'Web Examples',
    minorTitle: 'Minor Revisions',
    minorSubtitle: 'Covered free under your 4x Revision Tickets',
    minorSummary:
      'Light polish and tweaks that stay aligned with our agreed concept and initial brief.',
    minorVideo: [
      'Fixing typos in text/captions or adjusting subtitle placement & size',
      'Tweaking BGM/SFX volume or trimming pacing slightly',
      'Adjusting accent text colors, swapping 1–2 B-roll clips, or repositioning logo',
    ],
    minorWeb: [
      'Updating copywriting, business hours, pricing, or WhatsApp/social links',
      'Swapping photos, logos, or banners inside existing slots',
      'Tweaking button colors, font sizing, or subtle spacing',
    ],
    majorTitle: 'Major Revisions',
    majorSubtitle: 'Outside free quota (we discuss fair scope/cost adjustment first)',
    majorSummary:
      'Big changes that overhaul the core concept or add new features outside the initial brief.',
    majorVideo: [
      'Changing the entire storyline, visual direction, or re-recording script/voice-over from scratch',
      'Extending duration past package limits (> 3 minutes on single video)',
      'Replacing all A-roll talent footage after final render',
    ],
    majorWeb: [
      'Rebuilding the entire layout structure or switching themes from scratch',
      'Adding extra pages or complex modules beyond company profile (e-commerce, payment gateway, multi-role auth)',
      'Changing database architecture or integrating new third-party backends',
    ],
    steps: [
      { title: 'Clear Brief', desc: 'Align goals, refs & assets' },
      { title: 'Concept', desc: 'Approve hook / wireframe' },
      { title: 'Build', desc: 'Code or AI video edit' },
      { title: 'Revise', desc: 'Up to 4x minor tickets' },
      { title: 'Go Live!', desc: 'Final handover / launch' },
    ],
  },
  career: {
    eyebrow: '06 · MY JOURNEY SO FAR',
    title: 'From College Freelance to Full-Time Builder (2022–2026)',
    downloadCvBtn: 'Download Full CV (PDF)',
    certsTitle: 'Verified Certifications',
    partnersEyebrow: 'WORKED ALONGSIDE',
    partnersTitle: 'Clients & Partners',
    bubbleText: 'Hello, Future Partner!',
    bubbleDesc:
      'Looking for a reliable web/content collaborator or hiring someone versatile for your team? Let’s chat casually first!',
    timeline: [
      {
        period: '2025 – Present',
        role: 'Graphic Designer & System Builder',
        org: 'Star Champs Indonesia (Full-Time)',
        tag: 'Full-Time',
        points: [
          'Produced 200+ digital & print designs; helped grow @starchamp.id by ~200% in under 1 year',
          'Built real internal software: TheraCare, AAC Web, Rust Desktop Pegboard & Outing Command Center',
          'Head PIC for National Seminar "The Journey of Hope" (100+ attendees, with Great Eastern Life)',
          'Tenant PIC at Walk for Autism 2025 & SPEKIX 2025',
        ],
      },
      {
        period: '2024 – 2026',
        role: 'Founder / Commissioner',
        org: 'Sagara Karya Kreanusati',
        tag: 'Agency',
        points: [
          'Co-founded a small creative & digital studio delivering branding, event coverage, content & websites',
        ],
      },
      {
        period: '2024',
        role: 'Cloud Computing Cohort (MSIB)',
        org: 'Bangkit Academy by Google, GoTo & Traveloka',
        tag: '464 Hours',
        points: [
          'Intensive training in Cloud Architecture, DevOps, Backend APIs & Google Cloud Platform',
          'Served as API Developer for the PadiCareID Capstone Project',
        ],
      },
      {
        period: 'Aug 2024',
        role: 'Information Systems Coordinator & Photographer',
        org: 'KLB HIMPSI 2024 — Novotel TangCity',
        tag: 'National Event',
        points: [
          'Built the free counseling registration portal & real-time Spreadsheet e-voting system + event photography',
        ],
      },
      {
        period: '2022 – 2024',
        role: 'Freelance Graphic Designer & Video Editor',
        org: 'Fastwork & Independent Clients',
        tag: 'Freelance',
        points: [
          'Where my flight hours started: brand identities, social feeds (Canva) & promo videos (CapCut)',
        ],
      },
      {
        period: '2022 – 2026',
        role: 'B.Sc. Information Systems (GPA 3.88/4.00) · Student Council President',
        org: 'School of Technopreneur Nusantara (STMIK KUWERA)',
        tag: 'Education',
        points: [
          'Student Council President (2023–2024), Documentation Team (2022–2023) & Buddhist Worship PIC',
        ],
      },
    ],
  },
  contact: {
    eyebrow: '07 · LET’S CHAT FIRST',
    title: 'WORK WITH ME.',
    subtitle:
      "No pressure to commit right away—whether you're asking about video edits, a company website, or an open role on your team, my door is always open.",
    fastResponse: 'Fastest reply on WhatsApp',
    whatsappLabel: 'WhatsApp',
    copyEmailLabel: 'Copy Email',
    copiedLabel: 'Email Copied!',
    openWizardBtn: 'Open Booking Wizard',
    cvBtn: 'CV 2026 (PDF)',
    canvaBtn: 'Original Canva Deck',
    formEyebrow: 'DROP A QUICK NOTE',
    formTitle: 'Tell Me What You Need — Straight to WhatsApp',
    labelName: 'Your Name / Brand / Team',
    placeholderName: 'e.g. Alex — Studio Coffee / Tech Recruiter',
    labelService: 'What Shall We Talk About?',
    serviceOptions: [
      {
        value: 'AI Editor Social Media — Paket 12 Video (Rp 1,6jt)',
        label: 'AI Social Media Video Editor — 12 Videos (Rp 1,600,000)',
      },
      {
        value: 'AI Editor Social Media — Satuan 1 Video (Rp 185rb)',
        label: 'AI Social Media Video Editor — 1 Video Max 3 Min (Rp 185,000)',
      },
      {
        value: 'Jasa Web Company Profile — Basic + Hosting 1 Thn (Rp 500rb)',
        label: 'Company Profile Web — Basic + cPanel & 1-Yr Hosting (Rp 500,000)',
      },
      {
        value: 'Jasa Web Company Profile — Source Code Only (Rp 300rb)',
        label: 'Company Profile Web — Source Code Only (Rp 300,000)',
      },
      {
        value: 'Full-Time Hiring / Custom App Collaboration',
        label: 'Full-Time Hiring / Join Your Team / Custom App',
      },
    ],
    labelMessage: 'Quick Story / Initial Brief',
    placeholderMessage:
      'Keep it casual—share your rough idea, target timeline, or role details...',
    submitBtn: 'Send & Start Chatting on WhatsApp',
    footerHosted: 'Hosted on Vercel.',
    footerStory: 'Play Quick Intro',
    footerTop: 'Back to Top ↑',
  },
  wizard: {
    badge: 'STUDIO BOOKING',
    title: "Let's Build Your Package & Brief",
    subtitle:
      'Pick a service, choose your format, and send a neat booking ticket straight to my WhatsApp.',
    steps: ['Choose Service', 'Package & Style', 'Quick Brief', 'Order Ticket'],
    estimateLabel: 'Selected Estimate',
    guaranteeLabel: 'Free 4x Minor Revision Tickets',
    stepPrefix: 'STEP',
    step0Title: 'What can I help you build today?',
    step0Subtitle: "Pick one of the tracks below and we'll customize your package next.",
    startsFrom: 'From',
    step1TitlePrefix: 'Choose Package —',
    videoFormatPrompt: 'Choose Your Preferred Video Production Style:',
    videoFormats: [
      'A-Roll Real Talent + B-Roll Animation',
      'Full Animation (Motion & AI Visual)',
    ],
    step2Title: 'Quick Brief & Target Launch',
    step2Subtitle:
      'A clear brief upfront keeps production snappy and saves your 4x free minor revision tickets.',
    labelClient: 'Your Name / Brand',
    placeholderClient: 'e.g. Sarah — Artisan Roastery',
    labelTimeline: 'Target Timeline',
    timelines: [
      'ASAP (3–5 days)',
      'This week',
      'This month / recurring',
      'Flexible · Let’s discuss',
    ],
    labelBrief: 'Short Brief / Style References',
    placeholderBriefVideo:
      'e.g. 12 skincare tip Reels, we already have talent A-roll footage, need animated B-roll & fast subtitles.',
    placeholderBriefWeb:
      'e.g. Physiotherapy clinic company profile, 5 sections + WhatsApp booking button + location map.',
    step3Title: 'Your Booking Ticket Is Ready',
    step3Subtitle:
      'Give your summary a quick glance, then tap below to send it straight to my WhatsApp.',
    ticketHeader: 'BOOKING TICKET SUMMARY · @EPIDOEY',
    fieldService: 'Service',
    fieldPackage: 'Package',
    fieldFormatVideo: 'Video Style',
    fieldFormatWeb: 'Deliverable',
    fieldClient: 'Client & Timeline',
    fieldBrief: 'Brief Summary',
    defaultClient: 'New Partner',
    defaultBrief: "We'll chat through the details on WhatsApp.",
    backBtn: 'Back',
    nextBtn: 'Continue',
    sendWaBtn: 'Send Ticket to WhatsApp',
    footerGuarantee: 'Free 4x Revision Tickets',
  },
  story: {
    replyPlaceholder: 'Send a quick note to @epidoey...',
    dualDevTitle: 'Web & App Dev',
    dualDevSub: 'Next.js · Cloud · Rust',
    dualEditTitle: 'AI Video Editor',
    dualEditSub: 'Motion · Reels · TikTok',
    video12Name: '12-Video Bundle',
    video12Sub: 'Real Talent A-Roll + Animated B-Roll / Full Animation · Free 4x Revisions',
    video1Name: 'Single 1 Video',
    video1Sub: 'Max 3 min · Clear brief · Free 4x Revision Tickets',
    videoWaCta: 'Ask About Editing Slots',
    webBasicName: 'Basic All-In',
    webBasicSub: '+ Simple cPanel & 1-Year Hosting Included · Free 4x Revisions',
    webSourceName: 'Source Code Only',
    webSourceSub: 'Clean full source code ready for self-hosting · Free 4x Revisions',
    webWaCta: 'Order Company Profile Web',
    ctaWaPrefix: 'Chat WhatsApp',
    ctaCvBtn: 'Download CV PDF 2026',
    ctaBackWeb: 'Explore Full Portfolio',
    slides: [
      {
        ringLabel: 'Meet Me',
        timeLabel: 'Just now',
        kicker: 'HEY! NICE TO MEET YOU · 黄玉金',
        title: 'Evid Wijaya',
        subtitle:
          'Full-Stack Developer & AI Social Media Video Editor based in Tangerang, Indonesia.',
      },
      {
        ringLabel: 'Palugada',
        timeLabel: '2m',
        kicker: 'WHY SO MANY SKILLS?',
        title: 'In This Economy, Go Full Palugada!',
        subtitle:
          'Photographer, EO, editor, talent, programmer, peer tutor for younger students, plus comedian as a passive skill haha.',
      },
      {
        ringLabel: 'Numbers',
        timeLabel: '5m',
        kicker: 'REAL TRACK RECORD',
        title: 'Verified Impact 2022–2026',
        subtitle: '100% real numbers from daily work, CV, and live repos—zero fluff.',
      },
      {
        ringLabel: 'Works',
        timeLabel: '12m',
        kicker: 'ACTUALLY LIVE ONLINE',
        title: '14+ Shipped Projects',
        subtitle: 'From an LDR photobooth & TheraCare therapy SaaS to native Rust desktop apps.',
      },
      {
        ringLabel: 'Video',
        timeLabel: '18m',
        kicker: 'RATECARD · VIDEO & MOTION',
        title: 'Need Social Video Edits?',
        subtitle:
          '12 Videos Rp 1.6M or 1 Video Rp 185k (max 3 min). A-Roll + Animated B-Roll / Full Animation.',
      },
      {
        ringLabel: 'Web',
        timeLabel: '24m',
        kicker: 'RATECARD · COMPANY PROFILE',
        title: 'Or a Business Website?',
        subtitle:
          'Basic Rp 500k (+ simple cPanel & 1-Year Hosting) or Source Code Rp 300k. Free 4x revisions.',
      },
      {
        ringLabel: 'Journey',
        timeLabel: '1h',
        kicker: 'SHORT STORY',
        title: 'Star Champs, Bangkit & HIMPSI',
        subtitle: 'From college freelance & Student Council President to 464-hr Cloud Cohort & full-time builder.',
      },
      {
        ringLabel: 'Talk',
        timeLabel: 'Active',
        kicker: 'PROJECTS OR FULL-TIME · OPEN',
        title: "Let's Grab a Chat!",
        subtitle:
          'Looking for a web/content partner or a versatile teammate? Ping me on WhatsApp or grab my CV.',
      },
    ],
  },
}
