export type AppCategory =
  | 'All'
  | 'Privacy & Security'
  | 'Utilities & PDF'
  | 'Health & Finance'
  | 'Audio & AI'
  | 'Personalization & Games';

export interface PublishedApp {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<AppCategory, 'All'>;
  summary: string;
  highlights: string[];
  stack: string;
  targetSdk: string;
  image?: string;
  iconKey:
    | 'shield'
    | 'wallet'
    | 'lock'
    | 'calendar'
    | 'volume'
    | 'mic'
    | 'qr'
    | 'puzzle'
    | 'file'
    | 'image';
  featured?: boolean;
  playStoreUrl: string;
}

export interface EngineeringService {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  outcome: string;
}

export const BUSINESS_INFO = {
  name: 'Bharatsoft Labs',
  legalDesignation: 'Independent Android Software Studio',
  email: 'nk9009aza@gmail.com',
  playStoreUrl: 'https://play.google.com/store/apps/dev?id=8896767437969149192',
  developerId: '8896767437969149192',
  appCountLabel: '20+ Apps Shipped',
  heroImage: `${import.meta.env.BASE_URL}src/assets/images/hero_android_studio_1796308244009.jpg`,
  labImage: `${import.meta.env.BASE_URL}src/assets/images/about_engineering_lab_1796308247273.jpg`,
};

export const STUDIO_BENCHMARKS = [
  {
    value: '20+',
    label: 'Published Android Apps',
    detail: 'Live across utilities, privacy, health, audio, and casual games',
  },
  {
    value: 'API 35',
    label: 'Modern Android SDK',
    detail: 'Kotlin, Jetpack Compose, Material 3, and Play Policy compliance',
  },
  {
    value: 'Offline-First',
    label: 'Low-Latency Architecture',
    detail: 'Room local persistence, minimal battery draw, fast cold startup',
  },
  {
    value: 'Direct',
    label: 'Principal-Led Delivery',
    detail: 'End-to-end engineering, Play Console launch, and long-term maintenance',
  },
];

export const ENGINEERING_SERVICES: EngineeringService[] = [
  {
    index: '01.',
    title: 'Custom Android App Engineering',
    summary:
      'Production-ready native Android applications built in Kotlin and Jetpack Compose for consumer utilities, fintech trackers, media tools, and business workflows.',
    deliverables: [
      'Clean MVVM & multi-module architecture',
      'Offline-first Room & DataStore persistence',
      'Background WorkManager & foreground services',
    ],
    outcome: 'Shipped with 99.5%+ crash-free session stability targets.',
  },
  {
    index: '02.',
    title: 'Material Design 3 & Product UI',
    summary:
      'Readable, responsive mobile interfaces tuned for one-handed ergonomics, dark/light system polarity, and smooth 60–120fps scrolling across form factors.',
    deliverables: [
      'Figma-to-Compose adaptive layouts',
      'Custom canvas charts, waveforms & camera overlays',
      'Accessibility & dynamic font scaling support',
    ],
    outcome: 'Consistent UX across compact phones, foldables, and tablets.',
  },
  {
    index: '03.',
    title: 'Google Play Launch & Monetization',
    summary:
      'Complete release engineering from signed AAB packaging and Play Billing / AdMob mediation to strict Google Play policy compliance and store listing optimization.',
    deliverables: [
      'Play Console closed testing & staged rollouts',
      'Google Play Billing subscriptions & in-app purchases',
      'Privacy declarations, Data Safety & permissions audit',
    ],
    outcome: 'Smooth review approvals backed by 20+ live Play Store releases.',
  },
  {
    index: '04.',
    title: 'App Modernization & SDK Upgrades',
    summary:
      'Targeted upgrades for existing Android codebases—migrating legacy Java screens to Kotlin, updating targetSdkVersion, reducing APK size, and resolving ANRs.',
    deliverables: [
      'Target API level & Play policy migrations',
      'Startup time, memory & battery profiling',
      'Crashlytics diagnostics & automated regression fixes',
    ],
    outcome: 'Extends live app lifespan without rewriting core business logic.',
  },
];

export const PUBLISHED_APPS: PublishedApp[] = [
  {
    id: 'spam-call-blocker',
    name: 'Spam Call Blocker: Call Shield',
    tagline: 'Automated call screening & custom whitelist rules',
    category: 'Privacy & Security',
    summary:
      'Lightweight call protection utility enabling users to block unwanted spam numbers, enforce custom prefix blacklists, schedule quiet hours, and protect priority contacts.',
    highlights: [
      'Android CallScreeningService integration without draining battery',
      'Custom blocklists, prefix matching, and VIP whitelist overrides',
      'Time-scheduled call filtering with instant local block logs',
    ],
    stack: 'Kotlin · CallScreeningService · Room DB',
    targetSdk: 'Android 14 / API 34+',
    image: `${import.meta.env.BASE_URL}src/assets/images/showcase_privacy_security_1796308243564.jpg`,
    iconKey: 'shield',
    featured: true,
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'expense-tracker',
    name: 'Expense Tracker – Budget Planner',
    tagline: 'Daily spending ledger & category budget guardrails',
    category: 'Health & Finance',
    summary:
      'Fast, clutter-free personal finance app built for daily cashflow logging, monthly category limits, recurring expense reminders, and clear spending breakdowns.',
    highlights: [
      'Instant transaction entry with custom categories & currency support',
      'Monthly budget threshold alerts and visual spend summaries',
      '100% local private storage with CSV/report export options',
    ],
    stack: 'Kotlin · Jetpack Compose · Room · MPChart',
    targetSdk: 'Android 14 / API 34+',
    image: `${import.meta.env.BASE_URL}src/assets/images/showcase_productivity_finance_1796308245401.jpg`,
    iconKey: 'wallet',
    featured: true,
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'voice-recorder-pro',
    name: 'Voice Recorder Pro',
    tagline: 'High-clarity audio capture with built-in trimming',
    category: 'Audio & AI',
    summary:
      'Studio-focused Android voice recorder engineered for lectures, interviews, and voice notes with real-time waveform rendering, file lock, and non-destructive trim tools.',
    highlights: [
      'Configurable PCM/AAC bitrates with real-time amplitude visualizer',
      'Non-destructive audio trimmer and quick folder organization',
      'PIN-lock protection for confidential recordings',
    ],
    stack: 'Kotlin · MediaRecorder · AudioTrack · Canvas',
    targetSdk: 'Android 14 / API 34+',
    image: `${import.meta.env.BASE_URL}src/assets/images/showcase_audio_health_1796308246461.jpg`,
    iconKey: 'mic',
    featured: true,
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'calculator-vault',
    name: 'Calculator Vault: Hide Photos',
    tagline: 'Disguised scientific calculator with encrypted media vault',
    category: 'Privacy & Security',
    summary:
      'Dual-purpose privacy vault disguised behind a fully functional everyday calculator, isolating private photos, videos, and sensitive notes inside encrypted app storage.',
    highlights: [
      'Working calculator front-end with secret PIN trigger',
      'Scoped storage encryption outside public gallery indexing',
      'Quick decoy PIN and intruder attempt alert logging',
    ],
    stack: 'Kotlin · Jetpack Security · BiometricPrompt',
    targetSdk: 'Android 14 / API 34+',
    iconKey: 'lock',
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'lunacycle-tracker',
    name: 'LunaCycle: Period & Ovulation',
    tagline: 'Private cycle prediction & daily symptom calendar',
    category: 'Health & Finance',
    summary:
      'Thoughtful women’s wellness and cycle calendar designed with calm typography, smart cycle window forecasts, mood/symptom logging, and discreet local reminders.',
    highlights: [
      'Adaptive cycle length and fertile window calculations',
      'Zero mandatory account sign-up; data stays on-device',
      'Discreet notification copy and clean monthly calendar view',
    ],
    stack: 'Kotlin · Material 3 · WorkManager · Room',
    targetSdk: 'Android 14 / API 34+',
    iconKey: 'calendar',
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'text-to-speech-ai',
    name: 'Text to Speech: AI Voice',
    tagline: 'Natural speech synthesis for scripts & study notes',
    category: 'Audio & AI',
    summary:
      'Productivity and accessibility voice studio converting articles, scripts, and pasted notes into clear spoken audio with pitch, speed, and exportable WAV/MP3 output.',
    highlights: [
      'Multi-voice tone selection with live pitch and cadence sliders',
      'One-tap document import and background playback queue',
      'Direct audio file export for creators and learners',
    ],
    stack: 'Kotlin · Android TTS Engine · ExoPlayer',
    targetSdk: 'Android 14 / API 34+',
    iconKey: 'volume',
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'qr-scanner-generator',
    name: 'QR Scanner & Barcode Generator',
    tagline: 'Instant CameraX barcode decoding & custom QR studio',
    category: 'Utilities & PDF',
    summary:
      'Zero-bloat camera utility supporting instant QR, EAN, UPC, Wi-Fi, vCard, and URL decoding alongside high-contrast custom QR code generation and scan history.',
    highlights: [
      'ML Kit + CameraX sub-second auto-focus scanning',
      'Batch scan history with copy, share, and CSV export',
      'Offline Wi-Fi, contact, and URL QR generator',
    ],
    stack: 'Kotlin · CameraX · ML Kit Barcode',
    targetSdk: 'Android 14 / API 34+',
    iconKey: 'qr',
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'pdf-utility-suite',
    name: 'PDF Tools & Document Utility',
    tagline: 'Merge, compress, scan & organize mobile PDFs',
    category: 'Utilities & PDF',
    summary:
      'Everyday mobile document toolkit allowing students and professionals to convert images to PDF, merge multi-page packs, compress file sizes, and share cleanly.',
    highlights: [
      'On-device PDF rendering with zero cloud upload requirement',
      'Image-to-PDF batch scan with perspective edge crop',
      'Fast compression presets for email and portal uploads',
    ],
    stack: 'Kotlin · PdfRenderer · CameraX',
    targetSdk: 'Android 14 / API 34+',
    iconKey: 'file',
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'arrow-maze-puzzle',
    name: 'Arrow Maze: Escape Puzzle',
    tagline: 'Minimalist directional logic & brain-training game',
    category: 'Personalization & Games',
    summary:
      'Clean casual puzzle game built around directional grid logic, progressive difficulty chapters, smooth gesture feedback, and zero intrusive clutter.',
    highlights: [
      'Custom lightweight 2D canvas board engine with 60fps animations',
      'Hand-tuned logic levels from beginner to expert grids',
      'Offline playability with instant level state persistence',
    ],
    stack: 'Kotlin · Custom Canvas · HapticFeedback',
    targetSdk: 'Android 14 / API 34+',
    iconKey: 'puzzle',
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
  {
    id: 'devotional-4k-wallpapers',
    name: '4K Wallpaper Suite (Khatu Shyam, Mahadev, Radha Krishna)',
    tagline: 'Curated ultra-HD & AMOLED personalization collection',
    category: 'Personalization & Games',
    summary:
      'Series of high-resolution devotional and artistic wallpaper apps optimized for AMOLED displays, featuring fast caching, one-tap lockscreen crop, and daily curated feeds.',
    highlights: [
      'Coil/Glide adaptive memory caching for crisp 4K previews',
      'One-tap home screen, lock screen, and dual apply flows',
      'Lightweight delivery serving tens of thousands of installs',
    ],
    stack: 'Kotlin · Coil · WallpaperManager · Firebase',
    targetSdk: 'Android 14 / API 34+',
    iconKey: 'image',
    playStoreUrl: BUSINESS_INFO.playStoreUrl,
  },
];

export const PROCESS_PHASES = [
  {
    step: '01.',
    title: 'Scope & Technical Blueprint',
    description:
      'We define core user flows, Android API permissions, offline storage model, and monetization strategy before writing a line of code.',
  },
  {
    step: '02.',
    title: 'Native Kotlin & UI Craft',
    description:
      'Iterative builds delivered via private Firebase App Distribution / internal Play testing tracks so you test real APKs early.',
  },
  {
    step: '03.',
    title: 'Device Matrix QA & Profiling',
    description:
      'Verified across Android versions, low-RAM handsets, dark mode, and strict Google Play Data Safety & policy guidelines.',
  },
  {
    step: '04.',
    title: 'Play Console Launch & Support',
    description:
      'Production AAB submission, crash monitoring, ASO assets, and responsive post-launch updates.',
  },
];
