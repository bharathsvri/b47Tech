# B47 Tech — Official Website & Android Showcase

A modern, high-performance developer website for **B47 Tech**, built to showcase published Android applications and digital solutions.

The visual design system is derived directly from the official **B47 branding assets** (`B47-logo` and `B47-banner`), featuring a high-contrast obsidian slate palette, clean typography, purposeful spacing, and native product showcases.

---

## 🚀 Quick Start

Run the following commands in this directory (`website`):

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 🎨 Branding & Design System

The visual theme is anchored in the official B47 brand identity:

- **Background:** Deep Obsidian (`#090A0E`, `#0E1017`)
- **Surface / Cards:** Slate Black (`#12141C`, `#181B24`)
- **Primary / Monogram:** Crisp White (`#FFFFFF`, `#E2E8F0`)
- **Secondary:** Slate Grey (`#94A3B8`, `#64748B`)
- **Accent:** Emerald Tech Green (`#10B981`)
- **Typography:** Inter (Sans-serif) & JetBrains Mono (Code/Metadata)
- **Borders:** Subtle hairline borders (`rgba(255, 255, 255, 0.08)`)

All design variables are centralized in [`src/styles/variables.css`](src/styles/variables.css).

---

## 📱 Configured Android Applications

All application metadata, screenshots, and links are managed in [`src/data/apps.js`](src/data/apps.js):

1. **B47 Money Manager** (Flagship Showcase)
   - **Package ID:** `com.b47tech.moneymanager`
   - **Category:** Personal Finance & Productivity
   - **Status:** Closed Testing (Google Play)
   - **Architecture:** 100% Offline-First, Jetpack Compose, Room SQLite, Material 3
   - **Screenshots:** 6 verified screenshots included
   - **Play Store Link:** Configured for closed testing release

2. **Distance Alarm**
   - **Package ID:** `com.b47tech.distancealarm`
   - **Category:** Travel & Navigation
   - **Status:** Closed Testing (Google Play)
   - **Architecture:** 100% Offline & Private, Foreground Service, Google Maps & GPS, Jetpack Compose, Room SQLite
   - **Screenshots:** 2 verified screenshots included
   - **Play Store Link:** Configured for closed testing release

3. **B47 Cricket Score**
   - **Package ID:** `com.b47tech.cricketscore`
   - **Category:** Sports & Match Utilities
   - **Status:** Closed Testing (Google Play)
   - **Architecture:** Offline Native Android, Material 3, Haptic Feedback Engine
   - **Screenshots:** 8 verified screenshots included
   - **Play Store Link:** Configured for closed testing release

4. **Color Tap Challenge**
   - **Package ID:** `com.b47tech.colortapchallenge`
   - **Category:** Casual & Arcade Game
   - **Status:** Production (Live on Google Play)
   - **Architecture:** Lightweight Native Engine, Accessibility-First
   - **Screenshots:** 5 verified screenshots included
   - **Play Store Link:** Live production release on Google Play

---

## 🛠️ Project Structure

```
website/
├── public/
│   └── favicon.png            # Official B47 Developer Icon favicon
├── src/
│   ├── assets/
│   │   ├── branding/          # Official B47 logos and banners
│   │   └── apps/              # Verified icons, banners & screenshots
│   ├── components/
│   │   ├── Common/            # GooglePlayIcon, GithubIcon
│   │   ├── Header/            # Responsive navbar & mobile drawer
│   │   ├── Hero/              # Hero messaging & brand banner showcase
│   │   ├── Featured/          # Flagship product showcase & gallery
│   │   ├── AppCard/           # Reusable app card component
│   │   ├── AppShowcase/       # Filterable Android apps grid
│   │   ├── Modal/             # Lightbox screenshot preview modal
│   │   ├── About/             # Organization focus & architecture
│   │   ├── WhyOurApps/        # Product principles & philosophy
│   │   ├── TechStack/         # Java, Spring Boot, React, Kotlin, etc.
│   │   ├── Contact/           # Verified email, copy tool, GitHub profile
│   │   └── Footer/            # Dynamic copyright & quick navigation
│   ├── data/
│   │   └── apps.js            # Central data configuration
│   ├── pages/
│   │   └── Home.jsx           # Main landing page
│   ├── styles/
│   │   ├── variables.css      # Design system variables
│   │   └── global.css         # Global styles & resets
│   ├── App.jsx
│   └── main.jsx
├── index.html                 # SEO metadata & font preconnects
├── package.json
└── vite.config.js
```

---

## ⚙️ Adding New Applications or Updating Links

To update Google Play URLs, GitHub repositories, or add new apps, edit [`src/data/apps.js`](src/data/apps.js):

- `organization.links.playStoreDeveloper`: URL to Google Play Developer Page
- `organization.links.linkedin`: Add LinkedIn profile if desired
- `applications`: Add a new entry to the array with `icon`, `features`, `playStoreUrl`, and `screenshots`.
