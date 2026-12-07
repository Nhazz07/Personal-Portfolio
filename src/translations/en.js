const en = {
  nav: {
    location: 'Phnom Penh',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    repos: 'Repos',
    contact: 'Contact',
    talk: "Let's talk",
  },
  language: {
    english: 'English',
    khmer: 'ខ្មែរ',
    switchToEnglish: 'Switch to English',
    switchToKhmer: 'Switch to Khmer',
  },
  accessibility: {
    closeMenu: 'Close menu',
    openMenu: 'Open menu',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    scrollToTop: 'Scroll back to top',
    closeModal: 'Close dialog',
    downloadResume: 'Download resume PDF',
  },
  hero: {
    status: 'Available for banking backend internships',
    role: 'Java & Spring Boot Backend · Full-Stack Developer',
    intro:
      'Year 3 Software Engineering student at Limkokwing University in Phnom Penh. I build REST APIs with Java, Spring Boot & MySQL, full-stack e-commerce web apps with React, and run Anteiku Shop outside class.',
    resume: 'Resume (PDF)',
    downloadPdf: 'Download PDF',
    openInNewTab: 'Open in New Tab',
    resumeModalTitle: 'Sum Panha — Resume (PDF)',
    viewProjects: 'Selected Work',
    imageAlt: 'Sum Panha portrait',
    cardSubtitle: 'Software Engineering · Limkokwing University.',
    available: 'Available',
    copy: 'Copy',
    copied: 'Copied',
    facts: [
      { label: 'University', value: 'Limkokwing (2024–2028)' },
      { label: 'Target Role', value: 'Banking Backend Intern' },
      { label: 'Venture', value: 'Founder, Anteiku Shop' },
      { label: 'Location', value: 'Phnom Penh, KH' },
    ],
  },
  projects: {
    eyebrow: 'Selected Work',
    title: 'Featured Projects',
    subtitle: 'Backend APIs, full-stack e-commerce builds, and relational databases — click any card for architecture details.',
    code: 'Code',
    liveDemo: 'Live',
    apiDocs: 'API Docs',
    architecture: 'Architecture',
    details: 'Details',
    schema: 'Schema',
    modalArchitecture: 'System Architecture',
    modalEndpoints: 'Key Endpoints & Schema',
    modalHighlights: 'Engineering Notes',
    viewGithub: 'GitHub Profile',
    privateRepo: 'Local / Coursework',
    previewAlt: 'project preview',
    filters: {
      all: 'All',
      backend: 'Backend',
      fullstack: 'Full Stack',
      frontend: 'Frontend',
    },
    statuses: {
      live: 'Live',
      backend: 'Backend',
      fullstack: 'Full Stack',
      inProgress: 'WIP',
    },
    items: {
      'bank-system': {
        title: 'Bank Management System',
        description:
          'Core banking accounts, deposits, transfers & transaction ledger built in Java as groundwork for Spring Boot banking services.',
        highlights: [
          'Account validation and transfer logic designed around ACID balance integrity',
          'Structured transaction ledger keeping an auditable deposit/withdrawal history',
          'Clean OOP service layer structured for Spring Boot REST controller expansion',
        ],
      },
      'ecommerce-store': {
        title: 'Full-Stack E-Commerce',
        description:
          'Online storefront, category search, persistent shopping cart, user authentication, and order checkout pipeline.',
        highlights: [
          'End-to-end flow connecting responsive storefront views to a relational database',
          'Authentication, cart state persistence, and structured order checkout workflow',
          'RESTful product, inventory, and order APIs with explicit error handling',
        ],
      },
      reiatsu: {
        title: 'Reiatsu',
        description:
          'Anime catalogue pulling live series, ratings, and character data from the Jikan REST API with search and genre filtering.',
        highlights: [
          'Live Jikan v4 REST API integration with instant search and pagination',
          'Responsive catalogue cards for series metadata, scores, and characters',
          'Deployed live on Vercel with fast client-side navigation',
        ],
      },
      'hotel-db': {
        title: 'Hotel Booking Database',
        description:
          'Normalized 3NF MySQL schema and Java module handling guest records, room inventory, and conflict-free reservations.',
        highlights: [
          'Third Normal Form (3NF) tables eliminating duplicate guest and room records',
          'Strict primary and foreign key constraints across guests, rooms, and bookings',
          'Parameterized SQL queries designed to prevent overlapping booking dates',
        ],
      },
      'anteiku-dashboard': {
        title: 'Anteiku Shop Dashboard',
        description:
          'Internal admin tool built for my anime merch store to track stock levels, customer orders, and 1688.com sourcing.',
        highlights: [
          'Single view for order status, stock counts, and restock thresholds',
          'Workflow tailored to 1688.com supplier imports and local KHR/USD pricing',
          'Modular React components ready to hook into a persistent backend API',
        ],
      },
      'student-system': {
        title: 'Student Management UI',
        description:
          'Responsive React interface for managing student profiles, course enrollments, and searchable academic records.',
        highlights: [
          'Searchable student directory with live filtering and enrollment status',
          'Reusable table and form components built with Tailwind CSS',
          'Clean API client layer structured for a Spring Boot backend',
        ],
      },

      'solar-system': {
  title: 'Solar Overview System',
  description:
    'Interactive visualization exploring planetary orbits, celestial bodies, and real-time solar system telemetry.',
  highlights: [
    'Interactive orbital simulations with adjustable playback speeds and zoom controls',
    'Detailed planetary profiles covering mass, atmospheric composition, and moon counts',
    'Responsive dark-mode UI designed for smooth exploration across desktop and mobile',
  ],
},
    },
  },
  skills: {
    eyebrow: 'Technical Stack',
    title: 'Tools I build with',
    subtitle: 'Organized by layer so you can scan my backend, database, frontend, and DevOps stack quickly.',
    categories: {
      backend: 'Backend & Databases',
      frontend: 'Frontend',
      tools: 'DevOps & Tools',
      core: 'Core Languages & VCS',
    },
  },
  experience: {
    eyebrow: 'Experience & Education',
    openFor: 'Open for',
    viewProjects: 'See related projects',
    availability: ['Backend Internship', 'Junior Developer', 'Freelance'],
    rows: [
      {
        period: '2026 — Now',
        title: 'Backend Developer',
        subtitle: 'Java & Spring Boot REST APIs, MySQL/PostgreSQL, auth & layered architecture',
        projectCategory: 'backend',
      },
      {
        period: '2024 — Now',
        title: 'Founder, Anteiku Shop',
        subtitle: 'Anime merch e-commerce ops, 1688.com sourcing, fulfillment & internal React tooling',
        projectCategory: 'fullstack',
      },
      {
        period: '2024 — 2028',
        title: 'B.Sc. Software Engineering',
        subtitle: 'Limkokwing University, Phnom Penh — OOP, Data Structures & Databases',
        projectCategory: 'all',
      },
      {
        period: '2023 — 2024',
        title: 'High School Diploma (Bac II — Grade B)',
        subtitle: 'Krou Yeung School',
        projectCategory: null,
      },
    ],
  },
  repos: {
    eyebrow: 'GitHub Activity & Repos',
    viewAll: 'All repos',
    updated: 'Updated',
    emptyDesc: 'Source repository on GitHub',
    active: 'Active',
    contributions: 'contributions in the last year',
    recentGraph: 'Recent contribution graph',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk",
    note:
      'Looking for a Java & Spring Boot backend or full-stack intern in Phnom Penh? Email me directly or drop a quick note here — I reply fast.',
    nameLabel: 'Name',
    emailLabel: 'Email',
    messageLabel: 'Message',
    name: 'Your name',
    email: 'you@company.com',
    message: 'Role, internship timeline, or project details...',
    send: 'Send message',
    sending: 'Sending...',
    success: 'Message sent. Thanks for reaching out — I will get back to you soon.',
    error: 'Could not send message right now. Please email sumpanha1460@gmail.com directly.',
    copy: 'Copy',
    copied: 'Copied!',
  },
  footer: {
    description: 'Software Engineering student building Java & Spring Boot backends and full-stack web apps.',
    builtWith: 'Phnom Penh, Cambodia.',
  },
}

export default en
