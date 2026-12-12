# B47 Tech — Official Website & Application Showcase

A modern, high-performance static developer website for **B47 Tech**, built with **pure HTML and CSS** (plus minimal inline Vanilla JavaScript helpers) to showcase published Android and Windows applications.

The visual design system is derived directly from the official **B47 branding assets** (`B47-logo` and `B47-banner`), featuring a high-contrast obsidian slate palette, clean typography, purposeful spacing, and native product showcases—with zero build step or framework dependencies.

---

## 🚀 Quick Start

Because the site is pure static HTML and CSS, no `npm install` or build step is required:

1. Open [`index.html`](index.html) directly in any modern browser, **or**
2. Serve the root directory with any static HTTP server (e.g., VS Code Live Server, `python -m http.server`, or Netlify static publish from `.`).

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

All design tokens are centralized in [`css/variables.css`](css/variables.css), and layout/component styles live in [`css/styles.css`](css/styles.css).

---

## 📱 Configured Applications

1. **Money Manager Expense & Budget** (Flagship Showcase)
   - **Package ID:** `com.b47tech.moneymanager`
   - **Category:** Finance & Productivity (Android)
   - **Status:** Production (Google Play)
   - **Screenshots:** 6 verified screenshots included

2. **Distance Alarm**
   - **Package ID:** `com.b47tech.distancealarm`
   - **Category:** Travel & Navigation (Android)
   - **Status:** Closed Testing (Google Play)
   - **Screenshots:** 2 verified screenshots included

3. **Cricket Score – Match Tracker**
   - **Package ID:** `com.b47tech.cricketscore`
   - **Category:** Sports & Match Utilities (Android)
   - **Status:** Closed Testing (Google Play)
   - **Screenshots:** 8 verified screenshots included

4. **Color Tap Challenge**
   - **Package ID:** `com.b47tech.colortapchallenge`
   - **Category:** Casual & Arcade Game (Android)
   - **Status:** Production (Google Play)
   - **Screenshots:** 5 verified screenshots included

5. **B47 Screen Recorder**
   - **Package ID:** `9p7pll4xnm4v`
   - **Category:** Photo & Video (Windows Desktop)
   - **Status:** Production (Microsoft Store)
   - **Screenshots:** 3 verified screenshots included

---

## 🛠️ Project Structure

```
b47Tech/
├── assets/
│   ├── branding/          # Official B47 logos and banners
│   └── apps/              # Verified icons, banners & screenshots
├── css/
│   ├── variables.css      # Design system CSS variables
│   └── styles.css         # Global, layout, filter, and modal styles
├── index.html             # Complete semantic HTML5 page, SEO metadata & inline JS helpers
├── site.webmanifest       # Web app manifest
├── sitemap.xml            # Search engine XML sitemap
├── robots.txt             # Crawler rules
├── ads.txt                # Google AdSense verification
└── favicon.*              # Cross-browser favicons and Apple touch icon
```
