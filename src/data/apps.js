// ============================================================================
// B47 Tech - Brand & Application Configuration Data
// Source of truth derived from repository assets & Google Play Console QA docs
// ============================================================================

// Brand Assets
import b47Logo from '../assets/branding/B47_Developer_Icon_512x512.png';
import b47LogoWhiteOnBlack from '../assets/branding/B47-logo-black.png';
import b47LogoBlackOnWhite from '../assets/branding/B47-logo.png';
import b47Banner from '../assets/branding/B47-banner.png';
import b47Banner4K from '../assets/branding/B47_Developer_Profile_Header_4096x2304.jpg';

// Money Manager Assets
import mmLogo from '../assets/apps/money-manager/app-logo.png';
import mmShot1 from '../assets/apps/money-manager/01.jpg';
import mmShot2 from '../assets/apps/money-manager/02.jpg';
import mmShot3 from '../assets/apps/money-manager/03.jpg';
import mmShot4 from '../assets/apps/money-manager/04.jpg';
import mmShot5 from '../assets/apps/money-manager/05.jpg';
import mmShot6 from '../assets/apps/money-manager/06.jpg';

// Cricket Score Assets
import csLogo from '../assets/apps/cricket-score/app-logo.png';
import csShot1 from '../assets/apps/cricket-score/01.jpg';
import csShot2 from '../assets/apps/cricket-score/02.jpg';
import csShot3 from '../assets/apps/cricket-score/03.jpg';
import csShot4 from '../assets/apps/cricket-score/04.jpg';
import csShot5 from '../assets/apps/cricket-score/05.jpg';
import csShot6 from '../assets/apps/cricket-score/06.jpg';
import csShot7 from '../assets/apps/cricket-score/07.jpg';
import csShot8 from '../assets/apps/cricket-score/08.jpg';

// Color Tap Challenge Assets
import ctLogo from '../assets/apps/color-tap/app-logo.png';
import ctBanner from '../assets/apps/color-tap/app-banner.png';
import ctShot1 from '../assets/apps/color-tap/Screenshot_20260827_122704.png';
import ctShot2 from '../assets/apps/color-tap/Screenshot_20260827_123057.png';
import ctShot3 from '../assets/apps/color-tap/Screenshot_20260827_123142.png';
import ctShot4 from '../assets/apps/color-tap/Screenshot_20260827_123227.png';
import ctShot5 from '../assets/apps/color-tap/Screenshot_20260827_125202.png';

// Distance Alarm Assets
import daLogo from '../assets/apps/distance-alarm/app-logo.png';
import daBanner from '../assets/apps/distance-alarm/app-banner.png';
import daShot1 from '../assets/apps/distance-alarm/02.png';
import daShot2 from '../assets/apps/distance-alarm/01.png';

// Screen Recorder Assets (Windows Desktop)
import srLogo from '../assets/apps/screen-recorder/app-logo.png';
import srShot1 from '../assets/apps/screen-recorder/01.jpg';
import srShot2 from '../assets/apps/screen-recorder/02.jpg';
import srShot3 from '../assets/apps/screen-recorder/03.png';

export const organization = {
  name: "B47 Tech",
  shortName: "B47",
  developerName: "Bharath Pandi",
  developerRole: "Founder & Lead Software Engineer",
  logo: b47Logo,
  logoWhiteOnBlack: b47LogoWhiteOnBlack,
  logoBlackOnWhite: b47LogoBlackOnWhite,
  banner: b47Banner,
  banner4K: b47Banner4K,
  tagline: "Building Simple, Useful Digital Experiences",
  subtagline: "Explore our collection of Android applications designed to provide simple, practical and reliable experiences.",
  bannerCaption: "Building Innovative Digital Solutions with Java, Spring Boot, React and Modern Technologies",
  aboutSummary: "B47 Tech is a focused software engineering studio founded by Bharath Pandi, specializing in high-performance Android applications and modern digital solutions. We engineer offline-first, privacy-conscious utilities and responsive applications built on solid software foundations.",
  
  // Official Links & Social Configuration
  links: {
    github: "",
    email: "bharathsvri@gmail.com",
    // Configurable Google Play Console Developer Profile URL
    playStoreDeveloper: "https://play.google.com/store/apps/developer?id=B47+Tech",
    youtube: "https://youtube.com/@b47tech?si=hazFzeobwQKOo7xk",
    companyLinkedin: "https://www.linkedin.com/company/b47-tech/home/",
    developerLinkedin: "https://www.linkedin.com/in/bharathsvri/",
    linkedin: "https://www.linkedin.com/company/b47-tech/home/",
    website: ""
  }
};

export const applications = [
  {
    id: "money-manager",
    name: "Money Manager Expense & Budget",
    shortName: "Money Manager",
    category: "Finance & Productivity",
    platform: "Android",
    status: "Production", // Production | Closed Testing | Coming Soon
    featured: true,
    packageName: "com.b47tech.moneymanager",
    // Play Store URL: Configured for production release
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.b47tech.moneymanager",
    // Optional source link
    githubUrl: null,
    icon: mmLogo,
    banner: null,
    badgeText: "Flagship Utility",
    tagline: "100% Offline-First Personal Finance & Expense Manager",
    description: "Money Manager Expense & Budget is a modern, privacy-focused financial companion built on Jetpack Compose and Room SQLite. It empowers users to record daily income and expenses, manage multi-account balances, establish disciplined budgets, and analyze financial health without any cloud synchronization or third-party tracking.",
    architecture: [
      "100% Offline-First",
      "Jetpack Compose",
      "Room SQLite",
      "Material 3",
      "Biometric & PIN Lock"
    ],
    features: [
      {
        title: "100% Offline & Private",
        description: "Zero external server dependencies. All transaction ledgers and financial balances remain strictly on your local device."
      },
      {
        title: "Multi-Account Management",
        description: "Track balances across cash wallets, bank accounts, and savings vaults with seamless fund transfer logging."
      },
      {
        title: "Spending Analytics & Categorization",
        description: "Visual breakdown charts and real-time category distribution to help you identify trends and control spending."
      },
      {
        title: "Monthly Budget Tracking",
        description: "Set custom category limits with real-time progress indicators to stay within your planned monthly targets."
      },
      {
        title: "Biometric & PIN Protection",
        description: "Hardware-backed biometric fingerprint/face authentication with fallback PIN for complete confidentiality."
      },
      {
        title: "PDF & CSV Statement Export",
        description: "Generate clean, paginated PDF transaction reports and CSV files for personalized date ranges."
      }
    ],
    screenshots: [
      { id: 1, src: mmShot1, alt: "B47 Money Manager Dashboard", title: "Consolidated Dashboard", caption: "Total net worth, quick actions, account balances, and recent transaction records" },
      { id: 2, src: mmShot2, alt: "B47 Money Manager Transactions Filter", title: "Transaction Ledger", caption: "Filtering by month, type (expense, income, transfer), and live calculations" },
      { id: 3, src: mmShot3, alt: "B47 Money Manager Financial Analytics", title: "Visual Analytics", caption: "Categorized spending breakdown charts and distribution analytics" },
      { id: 4, src: mmShot4, alt: "B47 Money Manager Multi-Accounts", title: "Account Management", caption: "Cash wallets, bank accounts, and dedicated savings accounts" },
      { id: 5, src: mmShot5, alt: "B47 Money Manager Budgets", title: "Monthly Budgets", caption: "Category-level spending limits with progress indicators" },
      { id: 6, src: mmShot6, alt: "B47 Money Manager Preferences", title: "Security & Preferences", caption: "AMOLED dark mode, biometric fallback, and data export settings" }
    ]
  },
  {
    id: "distance-alarm",
    name: "Distance Alarm",
    shortName: "Distance Alarm",
    category: "Travel & Navigation",
    platform: "Android",
    status: "Closed Testing",
    featured: false,
    packageName: "com.b47tech.distancealarm",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.b47tech.distancealarm",
    githubUrl: null,
    icon: daLogo,
    banner: daBanner,
    badgeText: "Transit & Travel",
    tagline: "Smart GPS Distance Arrival Alerts. Never Miss Your Stop!",
    description: "Distance Alarm is an intelligent, privacy-first transit location alarm engineered for commuters, travelers, and transit passengers. Set multi-stage arrival thresholds, relax with your screen locked, and receive progressive haptic vibrations and sound alerts well before reaching your bus stop, train station, or destination.",
    architecture: [
      "100% Offline & Private",
      "Foreground Service",
      "Google Maps & GPS",
      "Jetpack Compose",
      "Room SQLite"
    ],
    features: [
      {
        title: "Progressive Distance Milestones",
        description: "Receive advance heads-up alerts as you draw closer to your stop (e.g., 500m, 300m, 100m) with plenty of time to prepare."
      },
      {
        title: "Reliable Screen-Off Tracking",
        description: "Engineered with an optimized Android Foreground Service to track distance continuously with zero interruptions when your screen is locked."
      },
      {
        title: "Anti-Jitter GPS Protection",
        description: "Smart hysteresis logic prevents repeated or false alarms caused by natural GPS signal drift and stationary traffic pauses."
      },
      {
        title: "Interactive Map & Landmark Search",
        description: "Pinpoint destination coordinates effortlessly via search bar autofill or by tapping directly on the high-contrast map."
      },
      {
        title: "Customizable Alarm Profiles",
        description: "Configure sound alerts, tactile vibration patterns, and alarm ring durations from 5 seconds up to continuous ring."
      },
      {
        title: "100% On-Device Privacy",
        description: "Zero external tracking. All GPS calculations run in-memory on your phone with no account required and no cloud coordinate uploads."
      }
    ],
    screenshots: [
      { 
        id: 1, 
        src: daShot1, 
        alt: "Distance Alarm Active Tracking Dashboard", 
        title: "Active Tracking Dashboard", 
        caption: "Live remaining distance hero indicator, active tracking status, GPS accuracy precision badge, and alert point threshold selection" 
      },
      { 
        id: 2, 
        src: daShot2, 
        alt: "Distance Alarm Preferences & Settings", 
        title: "Alarm Settings & Preferences", 
        caption: "Sound alerts, tactile haptics, strong arrival alerts, ring duration controls, and AMOLED dark mode" 
      }
    ]
  },
  {
    id: "cricket-score",
    name: "Cricket Score – Match Tracker",
    shortName: "Cricket Score",
    category: "Sports & Match Utilities",
    platform: "Android",
    status: "Closed Testing",
    featured: false,
    packageName: "com.b47tech.cricketscore",
    // Configurable Play Store URL
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.b47tech.cricketscore",
    closedTesting: {
      isActive: true,
      googleGroupUrl: "https://groups.google.com/g/b47cricketscore",
      optInUrl: "https://play.google.com/apps/testing/com.b47tech.cricketscore",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.b47tech.cricketscore",
      targetTesters: 12,
      durationDays: 14,
      mutualExchange: true
    },
    githubUrl: null,
    icon: csLogo,
    banner: null,
    badgeText: "Sports Utility",
    tagline: "Tactile Local Cricket Match Scorer & Tournament Manager",
    description: "Cricket Score – Match Tracker provides local cricket teams, club organizers, and match scorers with an intuitive, reliable ball-by-ball scoring system. Designed for grassroots, box, and club matches with full customization over overs, ball types, and local tournament rules.",
    architecture: [
      "Native Android",
      "Material 3 UI",
      "Haptic Feedback Engine",
      "Instant Undo Stack"
    ],
    features: [
      {
        title: "Ball-by-Ball Live Scoring",
        description: "Rapid one-tap scoring for dot balls, singles, boundaries, extras, and dismissals with instant undo capability."
      },
      {
        title: "Flexible Match Setup",
        description: "Choose quick standard overs (5, 10, 15, 20) or define any custom over count, with Tennis and Leather ball support."
      },
      {
        title: "Customizable Rules Engine",
        description: "Configurable rules for wide penalties, no-ball free hits, byes, and leg-byes matching your specific match regulations."
      },
      {
        title: "Team & Toss Management",
        description: "Full player roster configuration, interactive coin toss, and automatic batting/bowling rotation tracking."
      },
      {
        title: "Audio & Haptic Feedback",
        description: "Distinct audio chimes on boundaries and wickets, complemented by tactile vibration feedback while scoring."
      },
      {
        title: "High-Contrast Sunshine Readability",
        description: "Carefully calibrated dark and light themes engineered for legibility under bright outdoor daylight conditions."
      }
    ],
    screenshots: [
      { id: 1, src: csShot1, alt: "Match Setup Screen", title: "Match Setup", caption: "Configure team names, overs (1 to 50+), and ball specifications" },
      { id: 2, src: csShot2, alt: "Rules & Settings Screen", title: "Scoring Rules", caption: "Toggle wides, no-balls, free hits, byes, audio cues, and haptics" },
      { id: 3, src: csShot3, alt: "Match Toss Screen", title: "Toss Configuration", caption: "Conduct digital toss with automated decision recording" },
      { id: 4, src: csShot4, alt: "Live Scoring Console", title: "Live Scoring", caption: "Fast ball-by-ball interface with instant action buttons" },
      { id: 5, src: csShot5, alt: "Live Scoreboard", title: "Live Scorecard", caption: "Current run rate, required run rate, and partnership tracking" },
      { id: 6, src: csShot6, alt: "Player Batting Stats", title: "Player Statistics", caption: "Individual runs, balls faced, strike rates, and bowling economies" },
      { id: 7, src: csShot7, alt: "Fall of Wickets", title: "Fall of Wickets", caption: "Over-by-over progression and wicket timeline" },
      { id: 8, src: csShot8, alt: "Match Summary", title: "Match Summary", caption: "Comprehensive scorecard report at match completion" }
    ]
  },
  {
    id: "color-tap-challenge",
    name: "Color Tap Challenge",
    shortName: "Color Tap",
    category: "Casual & Arcade Game",
    platform: "Android",
    status: "Production",
    featured: false,
    packageName: "com.b47tech.colortapchallenge",
    // Configurable Play Store URL
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.b47tech.colortapchallenge",
    githubUrl: null,
    icon: ctLogo,
    banner: ctBanner,
    badgeText: "Arcade Reflex",
    tagline: "Fast-Paced Color Matching & Reflex Reaction Challenge",
    description: "Color Tap Challenge tests reaction time, cognitive focus, and pattern recognition in short, engaging play sessions. Built with accessibility at the forefront, every color prompt includes text labels and distinct geometric patterns so gameplay never relies solely on color perception.",
    architecture: [
      "Native Android",
      "Accessibility-First",
      "Dynamic Speed Engine",
      "Local High Score"
    ],
    features: [
      {
        title: "Fast Reaction Gameplay",
        description: "Tap the matching color chip before time expires. Difficulty progressively increases with score."
      },
      {
        title: "Accessibility-First Design",
        description: "Explicit color names and distinct geometric patterns accompany every color chip for color-blind accessibility."
      },
      {
        title: "Dynamic Difficulty Curve",
        description: "Shorter decision windows and multi-hue palettes scale gracefully as your round streak builds."
      },
      {
        title: "100% Offline Arcade",
        description: "Instant launch and local high score preservation with zero required network connection."
      },
      {
        title: "Clean Fair Experience",
        description: "Zero pay-to-win mechanics with optional rewarded ad continue upon game over."
      },
      {
        title: "Lightweight Footprint",
        description: "Ultra-fast startup, small download footprint, and battery-efficient native rendering."
      }
    ],
    screenshots: [
      { id: 1, src: ctShot1, alt: "Color Tap Challenge Classic Gameplay", title: "Classic Gameplay", caption: "Target color prompt with distinct geometric patterns, countdown bar, and lives counter" },
      { id: 2, src: ctShot2, alt: "Color Tap Challenge Instructions", title: "How to Play", caption: "Clear rules, scoring system, and accessibility guidance" },
      { id: 3, src: ctShot3, alt: "Settings and Preferences", title: "Game Preferences", caption: "Audio cues, vibration feedback, and accessibility toggles" },
      { id: 4, src: ctShot4, alt: "Score Record", title: "High-Score Tracking", caption: "Local score records and streak performance metrics" },
      { id: 5, src: ctShot5, alt: "Splash Screen", title: "Branded Splash Screen", caption: "Vibrant launcher icon and clean splash transition" }
    ]
  },
  {
    id: "b47-screen-recorder",
    name: "B47 Screen Recorder",
    shortName: "Screen Recorder",
    category: "Photo & Video",
    platform: "Windows",
    status: "Production",
    featured: false,
    packageName: "9p7pll4xnm4v",
    microsoftStoreUrl: "https://apps.microsoft.com/detail/9p7pll4xnm4v",
    playStoreUrl: null,
    githubUrl: null,
    icon: srLogo,
    banner: null,
    badgeText: "Windows Desktop",
    tagline: "Professional High-Performance Windows Screen & Studio Audio Recorder",
    description: "B47 Screen Recorder is a professional, high-performance Windows desktop application built for seamless screen capture and studio audio recording. Capture entire displays, specific application windows, or custom screen regions with crystal-clear microphone audio and native system playback sound.",
    architecture: [
      "Windows Desktop",
      "Low CPU / GPU Overhead",
      "Hardware Acceleration",
      "Dual Audio Stream Capture",
      "Microsoft Store Certified"
    ],
    features: [
      {
        title: "4 Flexible Capture Modes",
        description: "Effortlessly record full displays, designated software windows, or custom cropped screen regions with pixel-perfect clarity."
      },
      {
        title: "Studio Audio & Microphone Sync",
        description: "Capture crystal-clear voiceovers synchronized with native system audio playback with independent toggle controls."
      },
      {
        title: "Lightweight & Hardware-Accelerated",
        description: "Engineered for maximum frame rate stability with minimal CPU and memory impact during intensive gaming or workflows."
      },
      {
        title: "Built-In Recording Library",
        description: "Organize, inspect, and manage recorded sessions with instantaneous export."
      }
    ],
    screenshots: [
      { id: 1, src: srShot1, alt: "B47 Screen Recorder Mode Selection", title: "Capture Mode Selection", caption: "Full screen, active window, and custom region capture configuration" },
      { id: 2, src: srShot2, alt: "Recording Source Window Selection", title: "Source Selection Modal", caption: "Select specific application window or display source for recording" },
      { id: 3, src: srShot3, alt: "Active Recording Timer", title: "Active Recording State", caption: "Minimalist recording countdown timer with live status indicator" }
    ]
  }
];

// Technologies directly derived from the official B47 Developer Banner & Project Artifacts
export const technologies = [
  {
    name: "Java",
    role: "Core Backend & Enterprise Services",
    category: "Backend",
    bannerOfficial: true
  },
  {
    name: "Spring Boot",
    role: "Microservices & REST APIs",
    category: "Backend",
    bannerOfficial: true
  },
  {
    name: "React",
    role: "Web Frontends & Dashboards",
    category: "Frontend",
    bannerOfficial: true
  },
  {
    name: "PostgreSQL",
    role: "Relational Schemas & SQL Optimization",
    category: "Database",
    bannerOfficial: true
  },
  {
    name: "AWS",
    role: "Cloud Infrastructure & Serverless",
    category: "Cloud",
    bannerOfficial: true
  },
  {
    name: "Docker",
    role: "Containerization & CI/CD Pipelines",
    category: "DevOps",
    bannerOfficial: true
  },
  {
    name: "Kotlin",
    role: "Modern Android Application Development",
    category: "Mobile",
    bannerOfficial: false
  },
  {
    name: "Jetpack Compose",
    role: "Declarative Android UI Framework",
    category: "Mobile",
    bannerOfficial: false
  },
  {
    name: "Room SQLite",
    role: "100% Offline-First Local Data Persistence",
    category: "Mobile",
    bannerOfficial: false
  },
  {
    name: "Git & Version Control",
    role: "Version Control & Branch Management",
    category: "DevOps",
    bannerOfficial: true
  }
];

export const philosophy = [
  {
    number: "01",
    title: "100% Offline-First & Privacy Respected",
    description: "We believe your financial, match, and personal data belongs on your device. Our applications are engineered to function reliably without mandatory internet connections or telemetry bloatware."
  },
  {
    number: "02",
    title: "Purpose-Built, Uncluttered Simplicity",
    description: "Every button, view, and workflow exists for a specific functional reason. We strip away superfluous advertising pop-ups, artificial paywalls, and bloated navigation structures."
  },
  {
    number: "03",
    title: "Native Android Craftsmanship",
    description: "Crafted with Kotlin, Jetpack Compose, and Material Design 3 guidelines for buttery-smooth 60fps scrolling, minimal battery drain, and deep Android platform integration."
  },
  {
    number: "04",
    title: "Rigorous Testing & Continuous Polish",
    description: "Every release undergoes extensive closed testing and verification across real-world edge cases to ensure long-term stability and rock-solid calculations."
  }
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Apps", href: "#apps" },
  { label: "Featured", href: "#featured" },
  { label: "About", href: "#about" },
  { label: "Technology", href: "#tech" },
  { label: "Contact", href: "#contact" }
];
