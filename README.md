# Rishi Kumar — Creative Developer Portfolio

**Live Portfolio:** [https://rishikkumar-portfolio.vercel.app/](https://rishikkumar-portfolio.vercel.app/)

A modern, editorial developer portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Designed around a **Graphite × Electric Lime** visual identity, it presents Rishi Kumar's profile as an MCA student, Full Stack Developer, and backend-focused engineer with interactive components, persistent dark/light theming, a dedicated Projects archive page, and data-driven content modules.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Design System](#design-system)
3. [Repository Structure](#repository-structure)
4. [Architecture & How It Works](#architecture--how-it-works)
5. [Page Sections & Components](#page-sections--components)
6. [Featured Projects](#featured-projects)
7. [Customization Guide](#customization-guide)
8. [Getting Started](#getting-started)
9. [Accessibility & Motion](#accessibility--motion)

---

## Tech Stack

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| UI Library | `react` / `react-dom` | `^18.3.1` | Component architecture & state management |
| Build Tool | `vite` / `@vitejs/plugin-react` | `^6.0.7` / `^4.3.4` | Fast dev server, HMR, and production bundling |
| Styling | `tailwindcss` / `@tailwindcss/vite` | `^4.0.0` | Utility-first styling with CSS custom properties |
| Animation | `framer-motion` | `^11.15.0` | Scroll reveals, theme toggle motion, and modal transitions |
| Icons | `lucide-react` | `^0.469.0` | Minimal monochrome UI & technical iconography |

---

## Design System

The styling system is defined in `src/index.css` using CSS custom properties scoped to `[data-theme="dark"]` and `[data-theme="light"]`, paired with Google Fonts loaded in `index.html`.

### Color Palette — Graphite × Electric Lime

| Token | Dark Theme (`[data-theme="dark"]`) | Light Theme (`[data-theme="light"]`) | Usage |
| --- | --- | --- | --- |
| `--bg-primary` | `#171918` | `#F2F2E9` | Main page surface |
| `--bg-secondary` | `#202421` | `#E8EAE0` | Alternating sections & cards |
| `--bg-card` | `#252B27` | `#FFFFFF` | Elevated headers & highlighted cards |
| `--text-primary` | `#F1F2EB` | `#20231F` | Headings & primary copy |
| `--text-secondary` | `#A8ADA5` | `#696E63` | Supporting descriptions & labels |
| `--accent-lime` | `#C5E86C` | `#718D36` | Highlighted words, CTAs, indicators, numbers |
| `--accent-lime-contrast` | `#171918` | `#FFFFFF` | Text inside lime-filled CTA buttons |
| `--muted-green` | `#747E70` | `#8B9483` | Technical metadata & subtle labels |
| `--border-color` | `#303B35` | `#D9DDD0` | Architectural hairlines & borders |

### Typography

- **Display Headings (`--font-display`)**: `Space Grotesk` (`400`, `500`, `600`, `700`)
- **Body Copy (`--font-sans`)**: `Inter` (`400`, `500`, `600`)
- **Technical Labels & Code (`--font-mono`)**: `JetBrains Mono` (`400`, `500`, `600`)

---

## Repository Structure

```text
Portfolio/
├── index.html                  # SEO metadata, Google Fonts, and no-FOUC theme bootstrap script
├── package.json                # Dependencies and npm scripts (dev, build, preview)
├── vite.config.js              # Vite configuration with React & Tailwind CSS v4 plugins
├── public/
│   ├── favicon.svg             # Custom Graphite × Lime "R." SVG icon
│   └── Rishi_Kumar_Resume.pdf  # Downloadable single-page PDF resume
└── src/
    ├── main.jsx                # React 18 root mount
    ├── App.jsx                 # Theme state, IntersectionObserver active nav, and page layout
    ├── index.css               # Tailwind v4 import, theme tokens, patterns, and reduced-motion rules
    ├── assets/
    │   └── rishi-portrait.png  # Transparent portrait cutout rendered in the About section
    ├── data/
    │   ├── profile.js          # Profile details, About cards, Focus blocks, Journey & Learning data
    │   ├── skills.js           # Categorized technical skills (01–06)
    │   └── projects.js         # Featured projects data, tags, Live Demo & GitHub URLs
    └── components/
        ├── Navbar.jsx          # Sticky navbar, active indicator, social links, and mobile drawer
        ├── ThemeToggle.jsx     # Animated Sun/Moon dark-light switch
        ├── Hero.jsx            # Headline, CTAs, geometric backdrop, and interactive developer terminal
        ├── About.jsx           # Narrative, glowing portrait cutout, and 4 uniform InfoCard boxes
        ├── Skills.jsx          # Numbered bento-style skill grid
        ├── Projects.jsx        # Home showcase (max 3 projects) with "More Projects" CTA
        ├── ProjectsPage.jsx    # Dedicated #/projects archive page with search bar & tag filters
        ├── ProjectVisual.jsx   # Shared ProjectVisual, ProjectActions bar, and ProjectPreviewModal
        ├── Focus.jsx           # Development approach cards (01–03)
        ├── Journey.jsx         # Sticky MCA overview and vertical career/learning timeline
        ├── Learning.jsx        # Active exploration queue distinct from core skills
        ├── Contact.jsx         # Contact CTA, direct channels, and one-click email copy
        ├── Footer.jsx          # Brand mark, dynamic year, links, and Back to Top button
        ├── Reveal.jsx          # Reusable scroll-triggered reveal wrapper
        ├── MagneticButton.jsx  # Subtle pointer-reactive CTA wrapper
        └── CustomCursor.jsx    # Desktop-only custom cursor ring with pointer-fine check
```

---

## Architecture & How It Works

### 1. Flash-Free Dark/Light Theme Persistence
- Before React hydrates, an inline script in `index.html` reads `localStorage.getItem('rk-theme')` (defaulting to `'dark'`) and sets `data-theme` on `<html>` to prevent a flash of the wrong theme.
- `App.jsx` manages the `theme` state, persists changes back to `localStorage` under `'rk-theme'`, and updates `<html data-theme="...">`.
- All components read CSS custom properties (`var(--bg-primary)`, `var(--accent-lime)`, etc.), so switching themes updates the entire UI seamlessly.

### 2. Active Section Tracking
- `App.jsx` registers an `IntersectionObserver` across the six main navigation anchors (`home`, `about`, `skills`, `projects`, `journey`, `contact`).
- It compares visible intersection ratios and passes `activeSection` to `Navbar.jsx`, which animates the active lime underline using Framer Motion's `layoutId="nav-active-indicator"`.

### 3. Hash Routing (`#/projects`) & Data-Driven Content Layer
- Navigating via the **More Projects** CTA or `#/projects` switches to `ProjectsPage.jsx` while keeping `Navbar` and `Footer` consistent; `hashchange` listeners preserve browser Back/Forward history and section navigation back to the portfolio.
- Content is decoupled from presentation inside `src/data/`:
  - `src/data/profile.js`: Personal info, social/resume links, `ABOUT_CARDS`, `DEVELOPMENT_FOCUS`, `JOURNEY_MILESTONES`, and `LEARNING_ITEMS`.
  - `src/data/skills.js`: `SKILL_CATEGORIES` (`01`–`06`).
  - `src/data/projects.js`: `PROJECTS` (`01`–`04`), including `tags`, `stack`, `liveUrl`, and `githubUrl`.

---

## Page Sections & Components

1. **Navigation (`Navbar.jsx`, `ThemeToggle.jsx`)**
   - Brand mark `RISHI.K`, smooth-scrolling section links, GitHub & LinkedIn quick links, animated theme toggle, and keyboard-accessible (`Escape` closes) mobile drawer.
   - Transparent at the top of the page and transitions to a blurred semi-opaque bar (`--nav-scrolled`) after scrolling past `24px`.

2. **Hero (`Hero.jsx`)**
   - Left column: Availability pulse indicator, oversized `IDEAS INTO CODE. IMPACT INTO REALITY.` headline, role bar (`FULL STACK DEVELOPER // BACKEND-FOCUSED ENGINEER`), Prayagraj location & focus summary, **Explore My Work** & **Download Resume** buttons, and social links.
   - Right column: An interactive developer terminal (`rishi@dev-workspace:~`) surrounded by rotating SVG geometry and floating code tags. Visitors can type commands or click quick chips (`whoami`, `stack`, `focus`, `projects`, `help`, `clear`).

3. **About (`About.jsx`)**
   - Editorial narrative paired with a compact portrait card (`rishi-portrait.png`) featuring an image-only Electric Lime glow and four uniform-sized `InfoCard` boxes (`EDUCATION`, `LOCATION`, `FOCUS`, `INTERESTS`).

4. **Technical Skills (`Skills.jsx`)**
   - Six numbered categories (`01` Programming Languages, `02` Frontend, `03` Backend, `04` Databases, `05` Core Concepts, `06` Tools) with monochrome icons and hover-animated technology tags (without invented skill percentages).

5. **Featured Projects & Projects Archive (`Projects.jsx`, `ProjectsPage.jsx`, `ProjectVisual.jsx`)**
   - **Home Showcase (`Projects.jsx`)**: Displays up to **3 projects** in an alternating layout with custom architectural previews (`ProjectVisual`), **Inspect Preview** modal (`Escape` or backdrop click to close), a uniform two-slot **Live Demo** / **GitHub** action bar (`ProjectActions`), and a **More Projects** CTA linking to `#/projects`.
   - **Projects Archive (`ProjectsPage.jsx`)**: Dedicated Projects-only page featuring a live search bar, interactive tag filter pills (`All` + per-project relevant tags), result count, and reset filters action.

6. **Development Approach (`Focus.jsx`)**
   - Three numbered pillars (`01 — FULL STACK DEVELOPMENT`, `02 — BACKEND ENGINEERING`, `03 — PROBLEM SOLVING`).

7. **Education & Journey (`Journey.jsx`)**
   - Sticky left-hand MCA summary card paired with a four-stage vertical timeline (`Education`, `Technical Learning`, `Project Development`, `Current Career Focus`).

8. **Currently Learning (`Learning.jsx`)**
   - Dashed-border study cards clearly separated from core production expertise, covering Java & Spring Boot, Advanced DSA, System Design, Backend Architecture, and Scalable Database Design.

9. **Contact & Footer (`Contact.jsx`, `Footer.jsx`)**
   - Large typographic CTA (`Let's Talk ↗`), resume download, one-click email copy with visual confirmation, direct GitHub/LinkedIn links, current-year footer, and smooth **Back to Top** action.

---

## Featured Projects

| # | Project | Category | Links | Stack |
| --- | --- | --- | --- | --- |
| `01` | **Suraksha Kumbh** | Crisis Management / Emergency Response | [Live Demo](https://crisiscore.gurindersingh.dev/) | Live platform (`stack` editable in `projects.js`) |
| `02` | **FPMIS – Forensic Post-Mortem Intelligence System** | Forensic Technology / Digital Investigation | [Live Demo](https://fpmis.gurindersingh.dev/auth/login) | Live platform (`stack` editable in `projects.js`) |
| `03` | **HealthLink – AI-Powered Community Healthcare System** | AI / Healthcare Technology / Full-Stack Development | [GitHub](https://github.com/isthis-rishi/Health-Link-AI-Healthcare) | `React.js`, `Node.js`, `Express.js`, `Python`, `NLP/ML`, `MySQL`, `Firebase`, `JWT` |
| `04` | **RBLA – Role-Based Learning Application** | Full-Stack Development / EdTech | Pending repo URL in `projects.js` | Pending verified stack in `projects.js` |

---

## Customization Guide

### Update Personal & Contact Links
Edit `PROFILE` in `src/data/profile.js`:
```js
export const PROFILE = {
  email: 'rishi.kumar@example.com',       // Replace with your verified email
  githubUrl: 'https://github.com/',      // Replace with your GitHub profile URL
  linkedinUrl: 'https://www.linkedin.com/', // Replace with your LinkedIn profile URL
  resumeUrl: '/Rishi_Kumar_Resume.pdf',
  resumeFileName: 'Rishi_Kumar_Resume.pdf',
};
```

### Update Projects
Edit `PROJECTS` in `src/data/projects.js` to add verified technologies (`stack: [...]`), repository links (`githubUrl`), or live demo URLs (`liveUrl`).

### Replace the Resume PDF
Replace `public/Rishi_Kumar_Resume.pdf` with your updated resume file while keeping the same filename (or update `resumeUrl` / `resumeFileName` in `src/data/profile.js`).

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build Locally
```bash
npm run preview
```

---

## Accessibility & Motion

- **Skip Navigation**: Includes a keyboard-accessible `"Skip to main content"` link in `App.jsx`.
- **Keyboard Support**: Mobile menu drawer and project preview modal close on `Escape`; interactive elements expose clear `aria-label` and `aria-current` attributes.
- **Reduced Motion**: `App.jsx` wraps the application in `<MotionConfig reducedMotion="user">`, `Reveal.jsx` / `MagneticButton.jsx` / `CustomCursor.jsx` check `useReducedMotion()`, and `src/index.css` includes a `@media (prefers-reduced-motion: reduce)` fallback.
- **Pointer Detection**: `CustomCursor.jsx` only activates on devices matching `(pointer: fine)` and leaves touch devices with the native cursor.
