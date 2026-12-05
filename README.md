# Sum Panha — Personal Portfolio

Bilingual (**English / Khmer**) developer portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Framer Motion**, featuring Dark/Light themes, interactive project architecture modals, an in-browser PDF resume preview, live GitHub contribution graph & repositories, and an EmailJS contact form.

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
| Any English text (bio, titles, project descriptions, experience, contact) | `src/translations/en.js` |
| Any Khmer (`ខ្មែរ`) text | `src/translations/km.js` |
| Text inside the dark project preview diagrams (Core Banking, ERD, Store, etc.) | `src/components/Projects/ProjectVisual.jsx` |
| Skills list & categories | `src/data/skills.js` + `src/components/Skills/skillIcons.js` |
| Email address, GitHub, LinkedIn, TikTok links | `src/data/social.js` |
| GitHub username for live repos & contribution graph | `src/components/Experience/ExperienceRepos.jsx` (`GITHUB_USERNAME`) |
| Hero profile photo | `src/components/Hero/Hero.jsx` + `src/assets/images/` |
| Resume PDF file | Replace `src/assets/resume/SUMPANHA.pdf` |
| Colors, Dark/Light theme tokens, background grid/spotlight, marquee speed | `src/index.css` |
| Top navbar menu links & order | `src/constants/navLinks.js` |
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
| `src/App.jsx` | Main page layout assembling `PageBackground`, `Navbar`, `Hero`, `Projects`, `Skills`, `ExperienceRepos`, `Contact`, `Footer`, and shared project category filter state. |
| `src/index.css` | All Dark & Light CSS variables (`--color-ink`, `--color-electric`, `--color-violet`, `--color-accent`, etc.), typography rules, `.glass` utilities, background spotlight/grid/grain layers, and `@keyframes marquee-scroll`. |

---

### Content, Data & Translations (`src/data/`, `src/translations/`, `src/constants/`)

| File | What it contains |
| --- | --- |
| `src/translations/en.js` | **All English copy** for Navbar, Hero bio & 4 quick facts, Project titles/descriptions/highlights, Skills headings, Experience & Education timeline rows, GitHub labels, Contact form, and Footer. |
| `src/translations/km.js` | **All Khmer (`ខ្មែរ`) translations** mirroring `en.js`. |
| `src/data/projects.js` | Master array of projects (`PROJECTS`) & filter categories (`all`, `backend`, `fullstack`, `frontend`) — stores `id`, `year`, `status`, `visual`, `tech`, `github`, `demo`, `docs`, `architecture` nodes, and `endpoints`. |
| `src/data/skills.js` | 4 categorized skill groups (`backend`, `frontend`, `tools`, `core`) rendered in both the 2×2 cards and the running marquee. |
| `src/data/social.js` | `CONTACT_EMAIL` and `SOCIAL_LINKS` (`GitHub`, `LinkedIn`, `TikTok`, `mailto:` Email). |
| `src/constants/navLinks.js` | Top navigation & footer section links (`#work`, `#skills`, `#experience`, `#repos`, `#contact`). |

---

### Assets (`src/assets/`)

| File | What it contains |
| --- | --- |
| `src/assets/images/profile-manga.jpg` | Active lifestyle Hero photo (manga bookstore). |
| `src/assets/images/profile.jpg` | Original formal portrait (kept as backup). |
| `src/assets/images/Reiatsu.webp` | Compressed (`49 KB`) screenshot for the **Reiatsu** project card and modal. |
| `src/assets/resume/SUMPANHA.pdf` | Resume PDF used for both the in-browser preview modal and download buttons. |
| `src/assets/images/{comingsoon.jpg, gin.jpg, portfolio.png, Reiatsu.png}` | Legacy backup images (not imported into the production bundle). |

---

### Components (`src/components/`)

#### Navigation & Page Chrome
| File | What it contains |
| --- | --- |
| `src/components/Navbar/Navbar.jsx` | Sticky floating glass navbar with active-section scroll indicator, `EN / KH` toggle, theme toggle, `Let's talk` CTA, and mobile drawer menu. |
| `src/components/Footer/Footer.jsx` | Bottom brand summary, nav links, social buttons, and copyright line. |
| `src/components/UI/PageBackground.jsx` | Unified fixed background: top architectural spotlight, 52px hairline grid, counter-wash, and subtle SVG film grain. |
| `src/components/UI/ThemeToggle.jsx` | Dark / Light mode toggle button. |
| `src/components/UI/LanguageSwitcher.jsx` | `EN / KH` language switcher button. |
| `src/components/UI/ScrollProgress.jsx` | Thin `2px` top scroll progress bar. |
| `src/components/UI/ScrollToTop.jsx` | Floating bottom-right button to scroll smoothly back to top. |

#### Hero & Resume
| File | What it contains |
| --- | --- |
| `src/components/Hero/Hero.jsx` | Split Hero section: availability badge, intro, split **Resume (PDF)** preview + download CTA, GitHub/LinkedIn links, copyable email, and right-side profile card (photo + 4 personal facts + core stack icons). |
| `src/components/Hero/ResumeModal.jsx` | Portal-rendered modal embedding `SUMPANHA.pdf` with **Open in New Tab** and **Download PDF** controls. |

#### Projects
| File | What it contains |
| --- | --- |
| `src/components/Projects/Projects.jsx` | Selected Work section header, category filter pills (`All`, `Backend`, `Full Stack`, `Frontend`), 3-column project grid, and active modal state. |
| `src/components/Projects/ProjectCard.jsx` | Individual project card: clickable preview, title, year/status badge, description, tech tags, and footer links (`Live ↗`, `Code ↗`, `Architecture/Details/Schema →`). |
| `src/components/Projects/ProjectVisual.jsx` | Custom dark preview graphics for projects without screenshots (`BankApiVisual`, `EcommerceVisual`, `HotelErdVisual`, `DashboardVisual`, `StudentUiVisual`) and image rendering for screenshot-based projects (`Reiatsu`). |
| `src/components/Projects/ProjectModal.jsx` | Case-study modal displaying System Architecture flow diagram, Key Endpoints & Schema, Engineering Notes, and GitHub / Live Demo / API Docs actions. |

#### Skills
| File | What it contains |
| --- | --- |
| `src/components/Skills/Skills.jsx` | 2×2 categorized skill cards plus the running `SkillMarquee` underneath. |
| `src/components/Skills/SkillMarquee.jsx` | Smooth CSS-animated running languages & tools strip (pauses on hover, smooth edge fades). |
| `src/components/Skills/skillIcons.js` | Maps every skill name (`Java`, `Spring Boot`, `Docker`, `VS Code`, `Fedora Linux`, `GitHub`, etc.) to its icon and brand color. |

#### Experience, GitHub & Contact
| File | What it contains |
| --- | --- |
| `src/components/Experience/ExperienceRepos.jsx` | Side-by-side glass cards: **Experience & Education** timeline (linked to filtered Projects) on the left + live **GitHub Contribution Graph** & **Recent Repositories** for `@Nhazz07` on the right. |
| `src/components/Contact/Contact.jsx` | Direct contact panel (copyable email + social icons) paired with the EmailJS contact form with loading state and inline success/error banners. |

---

### State & Hooks (`src/context/`, `src/hooks/`)

| File | What it contains |
| --- | --- |
| `src/context/contexts.js` | Shared React context objects (`ThemeContext`, `LanguageContext`). |
| `src/context/ThemeContext.jsx` | `ThemeProvider` storing Dark/Light preference in `localStorage` and setting `data-theme` on `<html>`. |
| `src/context/LanguageContext.jsx` | `LanguageProvider` storing `en`/`km` in `localStorage`, updating `<html lang>` and `document.title`, and providing `t(key)`. |
| `src/hooks/useTheme.js` | Hook to read/toggle the current theme (`useTheme()`). |
| `src/hooks/useLanguage.js` | Hook to read/toggle the active language and translation helper (`useLanguage()`). |

---

## How to Add a New Project

1. **Add project metadata** in `src/data/projects.js` with a unique `id`, `category`, `year`, `tech`, `github`, `demo`, `architecture`, and `endpoints`.
2. **Add title, description, and bullet highlights** under `projects.items.<your-id>` in both `src/translations/en.js` and `src/translations/km.js`.
3. **Preview visual:** Either set `visual: 'image'` and pass an imported screenshot in `image`, or pick one of the built-in diagrams in `src/components/Projects/ProjectVisual.jsx`.
