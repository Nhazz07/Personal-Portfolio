# Sum Panha — Personal Portfolio

Bilingual (**English / Khmer**) unified midnight-dark (`#080d17`) portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, and a **Three.js cursor atmosphere** with Python-generated smoke textures. Features a full-bleed Hero, balanced About with PDF Resume preview, 2-column Education & Experience, interactive 3D glass folders, a 2-tab Portfolio (`Projects` + `Skills & GitHub` with live contribution graph), EmailJS Contact form, `Find Me` cards, and interactive Guestbook Comments.

---

## Quick Start

```bash
npm install        # Install dependencies
npm run dev        # Start local dev server (http://localhost:5173)
npm run build      # Create production bundle in dist/
npm run preview    # Preview the production build locally
npm run lint       # Run oxlint code checks
```

### Environment Variables (Optional)

Copy `.env.example` to `.env` if you want to manage EmailJS credentials via environment variables:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Quick Cheat Sheet — "Where Do I Change ___?"

| What you want to change | File(s) to edit |
| --- | --- |
| Project GitHub repo, Live Demo, API Docs URLs, tech tags, year, endpoints | `src/data/projects.js` |
| Any English text (Hero, About, Education, Experience, Projects, Contact) | `src/translations/en.js` |
| Any Khmer (`ខ្មែរ`) text | `src/translations/km.js` |
| Text inside the dark project preview diagrams (Core Banking, ERD, Store, etc.) | `src/components/Projects/ProjectVisual.jsx` |
| Skills list & categories | `src/data/skills.js` + `src/components/Skills/skillIcons.js` |
| Email address, GitHub, LinkedIn, TikTok links | `src/data/social.js` |
| GitHub username for live repos & contribution graph | `src/components/Projects/SkillsGitHubTab.jsx` (`GITHUB_USERNAME`) |
| Hero atmospheric photo | `src/components/Hero/Hero.jsx` (`profile-manga.jpg`) |
| Resume PDF file | Replace `src/assets/resume/SUMPANHA.pdf` |
| Guestbook default welcome message or storage key | `src/components/Contact/Contact.jsx` (`DEFAULT_COMMENTS`, `GUESTBOOK_STORAGE_KEY`) |
| Colors, cobalt accent, dark/light topographic contour lines, marquee speed | `src/index.css` |
| Floating navbar links & order | `src/constants/navLinks.js` |
| Browser tab title, SEO description, Open Graph preview image | `index.html` + `public/favicon.svg` + `public/og-image.png` |

---

## Complete File-by-File Map

### Root & Public Files

| File | What it contains |
| --- | --- |
| `index.html` | HTML entry point, Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`, `Noto Sans Khmer`), SEO & Open Graph (`og:image`) meta tags. |
| `package.json` | Project dependencies and npm scripts (`dev`, `build`, `lint`, `preview`). |
| `vite.config.js` | Vite configuration with React and Tailwind CSS v4 plugins. |
| `.oxlintrc.json` | Linter rules for React hooks and Fast Refresh checks. |
| `.env.example` | Template for `VITE_EMAILJS_*` environment variables. |
| `public/favicon.svg` | `SP` monogram browser tab icon. |
| `public/og-image.png` | `1200×630` social preview card shown when sharing your link on LinkedIn/Telegram. |
| `public/robots.txt` | Search engine crawl rules (`Allow: /`). |

---

### Core App & Styling (`src/`)

| File | What it contains |
| --- | --- |
| `src/main.jsx` | React root mount (`createRoot`) and global stylesheet import. |
| `src/App.jsx` | Dual-canvas storytelling layout: Dark Upper Half (`Hero`, `AboutSection`, `ExperienceEducation`, `FolderShowcase`) → luminous dark-to-light gradient band → Light Lower Half (`PortfolioSection`, `Contact`, `Footer`), plus `isLightZone` tracking for the adaptive floating navbar. |
| `src/index.css` | Midnight (`#080d17`), Light (`#f8fafc`), and Cobalt (`#2563eb`) theme tokens, `.topo-dark` & `.topo-light` organic SVG topographic contour backgrounds, `.bg-film-grain`, `.folder-perspective`, and `@keyframes marquee-scroll`. |

---

### Content, Data & Translations (`src/data/`, `src/translations/`, `src/constants/`)

| File | What it contains |
| --- | --- |
| `src/translations/en.js` | **All English copy** for Navbar, Hero, About, Education & Experience, 3D Folders, 7 Projects, Skills & GitHub, Contact, Guestbook, and Footer. |
| `src/translations/km.js` | **All Khmer (`ខ្មែរ`) translations** mirroring `en.js`. |
| `src/data/projects.js` | Master array of projects (`PROJECTS`) & filter categories (`all`, `backend`, `fullstack`, `frontend`) — stores `id`, `year`, `status`, `visual`, `image`, `tech`, `github`, `demo`, `docs`, `architecture` nodes, and `endpoints`. |
| `src/data/skills.js` | 4 categorized skill groups (`backend`, `frontend`, `tools`, `core`) rendered in both the 2×2 cards and the running marquee. |
| `src/data/social.js` | `CONTACT_EMAIL` and `SOCIAL_LINKS` (`GitHub`, `LinkedIn`, `TikTok`, `mailto:` Email). |
| `src/constants/navLinks.js` | Floating navigation & footer section links (`#home`, `#about`, `#portfolio`, `#contact`). |

---

### Assets (`src/assets/`)

| File | What it contains |
| --- | --- |
| `src/assets/images/profile-manga.jpg` | Full-bleed atmospheric Hero backdrop photo (manga bookstore). |
| `src/assets/images/profile.jpg` | Original formal portrait (kept as backup). |
| `src/assets/images/solar.png` | Screenshot for the **Solar Overview System** project card and 3D Projects folder preview. |
| `src/assets/images/Reiatsu.webp` | Compressed (`49 KB`) screenshot for the **Reiatsu** project card and 3D Projects folder preview. |
| `src/assets/resume/SUMPANHA.pdf` | Resume PDF used for both the in-browser preview modal and download buttons. |
| `src/assets/images/{comingsoon.jpg, gin.jpg, portfolio.png, Reiatsu.png}` | Legacy backup images (not imported into the production bundle). |

---

### Components (`src/components/`)

#### Navigation & Page Chrome
| File | What it contains |
| --- | --- |
| `src/components/Navbar/Navbar.jsx` | Centered floating adaptive dark/light glass pill navbar with Framer Motion sliding cobalt active pill, bouncing SVG pixel mascot (`NavMascot`), `EN / KH` toggle, and mobile drawer. |
| `src/components/Footer/Footer.jsx` | Minimal light-canvas footer with brand mark, quick nav links, copyright, and smooth `Back to top` button. |
| `src/components/UI/FluidSmoke.jsx` | Lazy-loaded Three.js cursor atmosphere; reacts to pointer and reduced-motion preferences. |
| `src/components/UI/animation/` | Three flowing cyan/cobalt ribbons, pooled smoke and spark particles, click blooms, and GPU resource cleanup. |
| `scripts/generate_smoke.py` | Deterministic Python smoke texture generator using only the standard library. |
| `src/components/UI/ScrollProgress.jsx` | Thin cobalt-to-cyan top scroll progress bar. |
| `src/components/UI/ScrollToTop.jsx` | Floating bottom-right cobalt button to scroll smoothly back to top. |

#### Upper Dark Storytelling Half (`#080d17`)
| File | What it contains |
| --- | --- |
| `src/components/Hero/Hero.jsx` | Full-bleed atmospheric opening over `profile-manga.jpg` with dawn-blue & midnight vignette, availability pill, display headline, and scroll cue. |
| `src/components/About/AboutSection.jsx` | 3-column About (`Hi, I'm Sum Panha` + split `View CV` modal/download CTA, center floating studio cutout with cursor-tracked **Gin Ichimaru** hover reveal & click-to-lock toggle, right bio + `View Projects` CTA + copyable email). |
| `src/components/Hero/ResumeModal.jsx` | Portal-rendered modal embedding `SUMPANHA.pdf` with **Open in New Tab** and **Download PDF** controls. |
| `src/components/Experience/ExperienceEducation.jsx` | 2-column Education & Experience timeline on dark topographic canvas; Experience rows jump to `#portfolio` and auto-filter by category. |
| `src/components/Experience/FolderShowcase.jsx` | 2 interactive 3D translucent dark glass folders (`Projects`, `Skills & GitHub`) that fan out miniature preview cards on hover and jump to the matching Portfolio tab on click. |

#### Lower Light Portfolio & Contact Half (`#f8fafc`)
| File | What it contains |
| --- | --- |
| `src/components/Projects/PortfolioSection.jsx` | Centered `Portfolio` header with a floating white 2-tab segmented control (`Projects`, `Skills & GitHub`) featuring a sliding cobalt active pill. |
| `src/components/Projects/ProjectCard.jsx` | Crisp white showcase card with clickable preview, title, year/status pill, description, tech tags, and smart footer (`Live ↗`, `Code ↗`, or `Local / Coursework` only when both URLs are empty, plus `Architecture/Details/Schema →`). |
| `src/components/Projects/ProjectVisual.jsx` | Custom dark preview graphics (`BankApiVisual`, `EcommerceVisual`, `HotelErdVisual`, `DashboardVisual`, `StudentUiVisual`) and screenshot rendering (`Solar Overview System`, `Reiatsu`). |
| `src/components/Projects/ProjectModal.jsx` | Crisp white portal case-study modal with dark `#0b1220` System Architecture flow diagram, Key Endpoints & Schema, Engineering Notes, and external links. |
| `src/components/Projects/SkillsGitHubTab.jsx` | 2×2 categorized colorful Tech Stack cards, pause-on-hover running tools marquee, and live `@Nhazz07` 28-week GitHub Contribution Graph & Recent Repositories. |
| `src/components/Skills/skillIcons.js` | Maps every skill name (`Java`, `Spring Boot`, `Oracle`, `Docker`, `Fedora Linux`, etc.) to its icon and brand color. |
| `src/components/Contact/Contact.jsx` | 2-column utility section: Left **Send a Message** (EmailJS) + **`Find Me`** social cards (with one-click Copy Email) | Right interactive **Leave a Comment** Guestbook persisted in `localStorage`. |

---

### State & Hooks (`src/context/`, `src/hooks/`)

| File | What it contains |
| --- | --- |
| `src/context/contexts.js` | Shared React context object (`LanguageContext`). |
| `src/context/LanguageContext.jsx` | `LanguageProvider` storing `en`/`km` in `localStorage`, updating `<html lang>` and `document.title`, and providing `t(key)`. |
| `src/hooks/useLanguage.js` | Hook to read/toggle the active language and translation helper (`useLanguage()`). |

---

## How to Add a New Project

1. **Add project metadata** in `src/data/projects.js` with a unique `id`, `category`, `year`, `tech`, `github`, `demo`, `architecture`, and `endpoints`.
2. **Add title, description, and bullet highlights** under `projects.items.<your-id>` in both `src/translations/en.js` and `src/translations/km.js`.
3. **Preview visual:** Either set `visual: 'image'` and pass an imported screenshot in `image`, or pick one of the built-in diagrams in `src/components/Projects/ProjectVisual.jsx`.


## Cursor animation — Python + Three.js

Move the mouse to draw layered silk ribbons and drifting smoke; click to release
an expanding bloom of smoke and sparks. The overlay passes all clicks through to
the portfolio, skips text inputs, and is disabled for touch-only pointers and
reduced-motion users. It stops rendering after the trail fades and clears when
the tab is hidden. Three.js loads in a separate chunk.

```bash
npm run generate:smoke  # Python 3; regenerate src/assets/effects/smoke.png
npm run dev            # Run the portfolio
```

The generated texture is included, so normal builds and hosting need no Python
runtime or backend. To tune the effect, edit the constants and particle settings
in `src/components/UI/animation/createSmokeScene.js`, or the GLSL in `shaders.js`.

During development, open `/scripts/animation-preview.html` for a continuous
figure-eight motion preview, recurring click blooms, and a dispose/recreate check.
This development page is not included in the production build.


## Spirit Portal

The About section includes an interactive anime portal featuring six inspiring characters — **Gin Ichimaru** (*Bleach*), **Naruto Uzumaki** (*Naruto*), **Senku Ishigami** (*Dr. STONE*), **William James Moriarty** (*Moriarty the Patriot*), **Kit Church** (*Love Through a Prism*), and **Ichigo Kurosaki** (*Bleach*) — each with its own color theme, full-size uncropped card artwork display, and bespoke live animation. Click **Enter anime mode** to open the 3D holographic character card deck. Navigate with the character dock, arrow buttons, keyboard (`ArrowLeft`/`ArrowRight`, `1`–`6`), or mobile touch swipes, and close with Escape, the close button, the return button, or clicking outside the card. The native modal locks page scrolling, traps keyboard focus, honors `prefers-reduced-motion`, and supports both English and Khmer.

- Component and dialog: `src/components/About/SpiritPortal.jsx`
- Per-character animations: `src/components/About/CharacterCardFX.jsx`
- Character registry & themes: `src/data/animeCharacters.js`
- Portal and responsive dialog styles: `src/components/About/SpiritPortal.css`
- Artwork: `src/assets/images/{gin,naruto,senku,moriarty,ichigo}.jpg`, `src/assets/images/kit.png`
- Text: `spirit` in `src/translations/en.js` and `src/translations/km.js`
