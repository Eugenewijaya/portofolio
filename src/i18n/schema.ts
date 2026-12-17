export interface ProjectTranslation {
  subtitle: string
  categoryLabel: string
  summary: string
  highlights: string[]
}

export interface RatecardPackageTranslation {
  id: string
  name: string
  badge?: string
  priceNote: string
  highlights: string[]
  whatsappLabel: string
}

export interface RatecardCategoryTranslation {
  eyebrow: string
  title: string
  tagline: string
  engineNote?: string
  requirement: string
  packages: Record<string, RatecardPackageTranslation>
}

export interface StudioStationTranslation {
  roomTag: string
  title: string
  subtitle: string
  eta: string
  deliverables: string[]
  accentLabel: string
}

export interface CareerEntryTranslation {
  period: string
  role: string
  org: string
  tag: string
  points: string[]
}

export interface StorySlideTranslation {
  ringLabel: string
  timeLabel: string
  kicker: string
  title: string
  subtitle: string
}

export interface TranslationDictionary {
  nav: {
    subtitle: string
    storyBtn: string
    bookingBtn: string
    cvBtn: string
    downloadCvFull: string
    bookingFull: string
  }
  chapters: Record<string, string>
  marquee: string[]
  hero: {
    topRight: string
    focusLabel: string
    roles: string[]
    headlineIntro: string
    bio: string
    highlightsTitle: string
    highlightsCount: string
    highlightLabels: string[]
    ctaStory: string
    ctaBooking: string
    ctaCv: string
    socialLabel: string
    portraitHintHalftone: string
    portraitHintPhoto: string
    portraitBtnMatrix: string
    portraitBtnPhoto: string
    portraitCaption: string
    metrics: Array<{ label: string; source: string }>
  }
  craft: {
    eyebrow: string
    title: string
    introBeforeEconomy: string
    introEconomy: string
    introMid: string
    introPalugada: string
    introAfter: string
    hats: Array<{ label: string; note: string; passive?: boolean }>
    tracks: Array<{
      badge: string
      trackNum: string
      title: string
      caption: string
      chips: string[]
      cta: string
    }>
    stackEyebrow: string
    stackTitle: string
    stackTabs: Record<'all' | 'frontend' | 'backend' | 'desktop' | 'creative', string>
  }
  tour: {
    eyebrow: string
    title: string
    subtitleBefore: string
    subtitleStrong: string
    subtitleAfter: string
    ctaBooking: string
    stepPrefix: string
    stations: StudioStationTranslation[]
  }
  works: {
    eyebrow: string
    title: string
    subtitle: string
    categories: Record<'Semua' | 'Web & SaaS' | 'Creative & Motion' | 'Company Profile' | 'AI & Tools', string>
    viewDetail: string
    detailShort: string
    showLess: string
    showAllPrefix: string
    showAllSuffix: string
    modalRepo: string
    modalLive: string
    reelsEyebrow: string
    reelsTitle: string
    reelsGridBadge: string
    reelsVerticalBadge: string
    reelsVerticalSub: string
    reelsFooterNote: string
    reelsItems: Array<{ title: string }>
    eventsItems: Array<{ title: string; role: string }>
    projects: Record<string, ProjectTranslation>
  }
  ratecard: {
    eyebrow: string
    title: string
    subtitleBefore: string
    subtitleStrong: string
    orderWizardBtn: string
    directWaTitle: string
    categories: Record<'video' | 'web', RatecardCategoryTranslation>
    revisionEyebrow: string
    revisionTitle: string
    ticketRule: string
    tabVideo: string
    tabWeb: string
    minorTitle: string
    minorSubtitle: string
    minorSummary: string
    minorVideo: string[]
    minorWeb: string[]
    majorTitle: string
    majorSubtitle: string
    majorSummary: string
    majorVideo: string[]
    majorWeb: string[]
    steps: Array<{ title: string; desc: string }>
  }
  career: {
    eyebrow: string
    title: string
    downloadCvBtn: string
    certsTitle: string
    partnersEyebrow: string
    partnersTitle: string
    bubbleText: string
    bubbleDesc: string
    timeline: CareerEntryTranslation[]
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    fastResponse: string
    whatsappLabel: string
    copyEmailLabel: string
    copiedLabel: string
    openWizardBtn: string
    cvBtn: string
    canvaBtn: string
    formEyebrow: string
    formTitle: string
    labelName: string
    placeholderName: string
    labelService: string
    serviceOptions: Array<{ value: string; label: string }>
    labelMessage: string
    placeholderMessage: string
    submitBtn: string
    footerHosted: string
    footerStory: string
    footerTop: string
  }
  wizard: {
    badge: string
    title: string
    subtitle: string
    steps: string[]
    estimateLabel: string
    guaranteeLabel: string
    stepPrefix: string
    step0Title: string
    step0Subtitle: string
    startsFrom: string
    step1TitlePrefix: string
    videoFormatPrompt: string
    videoFormats: string[]
    step2Title: string
    step2Subtitle: string
    labelClient: string
    placeholderClient: string
    labelTimeline: string
    timelines: string[]
    labelBrief: string
    placeholderBriefVideo: string
    placeholderBriefWeb: string
    step3Title: string
    step3Subtitle: string
    ticketHeader: string
    fieldService: string
    fieldPackage: string
    fieldFormatVideo: string
    fieldFormatWeb: string
    fieldClient: string
    fieldBrief: string
    defaultClient: string
    defaultBrief: string
    backBtn: string
    nextBtn: string
    sendWaBtn: string
    footerGuarantee: string
  }
  story: {
    replyPlaceholder: string
    dualDevTitle: string
    dualDevSub: string
    dualEditTitle: string
    dualEditSub: string
    video12Name: string
    video12Sub: string
    video1Name: string
    video1Sub: string
    videoWaCta: string
    webBasicName: string
    webBasicSub: string
    webSourceName: string
    webSourceSub: string
    webWaCta: string
    ctaWaPrefix: string
    ctaCvBtn: string
    ctaBackWeb: string
    slides: StorySlideTranslation[]
  }
}
