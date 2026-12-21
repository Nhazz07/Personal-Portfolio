const en = {
  nav: {
    home: 'Home',
    about: 'About',
    portfolio: 'Portfolio',
    contact: 'Contact',
  },
  language: {
    english: 'EN',
    khmer: 'ខ្មែរ',
    switchToEnglish: 'Switch to English',
    switchToKhmer: 'Switch to Khmer',
  },
  accessibility: {
    closeMenu: 'Close menu',
    openMenu: 'Open menu',
    scrollToTop: 'Scroll back to top',
    closeModal: 'Close dialog',
    downloadResume: 'Download resume PDF',
  },
  hero: {
    badge: 'Available for banking backend internships',
    kicker: 'Phnom Penh, Cambodia · Software Engineering',
    titleLine1: 'Building reliable',
    titleAccent: 'backend systems',
    titleLine2: '& clean web experiences.',
    subtitle: 'Sum Panha — Java, Spring Boot, Oracle/MySQL & React Developer.',
    scrollHint: 'Scroll to explore',
  },
  about: {
    hi: "Hi, I'm",
    name: 'Sum Panha',
    role: 'Backend & Full-Stack Developer',
    viewCv: 'View CV',
    viewProjects: 'View Projects',
    downloadPdf: 'Download PDF',
    openInNewTab: 'Open in New Tab',
    resumeModalTitle: 'Sum Panha — Resume (PDF)',
    mangaAlt: 'Sum Panha browsing manga shelves',
    bio:
      'As a Year 2 Software Engineering student at Limkokwing University in Phnom Penh, I focus on building reliable backend APIs with Java, Spring Boot, Oracle & MySQL alongside clean React web applications — and founded Edunity, a free learning platform where students can learn everything for free.',
    copy: 'Copy',
    copied: 'Copied',
  },
  spirit: {
    caption: 'Another side of me',
    enter: 'Enter anime mode',
    mode: 'Spirit mode',
    eyebrow: 'Behind the code',
    title: 'A little anime.',
    titleAccent: 'A lot of imagination.',
    description: 'The same curiosity that pulls me into a good story keeps me building something new. Here’s a little of my anime side, featuring Gin Ichimaru.',
    portraitAlt: 'Gin Ichimaru from Bleach',
    back: 'Back to my world',
  },
  timeline: {
    educationTitle: 'Education',
    experienceTitle: 'Experience',
    seeProjects: 'Related projects',
    education: [
      {
        school: 'Limkokwing University',
        program: 'Bachelor of Software Engineering',
        detail: 'OOP, Data Structures, Relational Databases & System Design',
        period: '2024 – 2028',
      },
      {
        school: 'Krou Yeung School',
        program: 'High School Diploma (Bac II)',
        detail: 'Graduated with National Exam Grade B',
        period: '2023 – 2024',
      },
    ],
    experience: [
      {
        org: 'Java & Spring Boot Projects',
        role: 'Backend Developer',
        detail: 'REST APIs, JWT auth, Oracle/MySQL ledgers & layered architecture',
        period: '2026 – Present',
        projectCategory: 'backend',
      },
      {
        org: 'Edunity',
        role: 'Founder & Lead Developer',
        detail: 'Founded a free student learning platform & community where students can learn everything for free',
        period: '2025 – Present',
        projectCategory: 'fullstack',
      },
      {
        org: 'Limkokwing & Independent Builds',
        role: 'Full-Stack Developer',
        detail: 'Interactive React UIs, full-stack e-commerce & relational DBs',
        period: '2024 – Present',
        projectCategory: 'all',
      },
    ],
  },
  folders: {
    eyebrow: 'Explore My Archive',
    hint: 'Hover to peek inside · Click any folder to jump down',
    items: [
      {
        id: 'projects',
        label: 'Projects',
        count: '7 builds',
      },
      {
        id: 'skills',
        label: 'Skills & GitHub',
        count: '23 tools · live stats',
      },
    ],
  },
  portfolio: {
    title: 'Portfolio',
    subtitle: 'Selected software builds, backend architecture, and my live engineering stack.',
    tabs: {
      projects: 'Projects',
      skills: 'Skills & GitHub',
    },
  },
  projects: {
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
      edunity: {
        title: 'Edunity',
        description:
          'A free student learning website and community I founded so students can explore courses, study resources, and learn everything for free.',
        highlights: [
          'Founded to make quality learning resources freely accessible for every student',
          'Open community learning hub built around structured study resources and collaboration',
          'Deployed live on Vercel with open-source codebase maintained on GitHub (ReanCircle-Community)',
        ],
      },
      'bank-system': {
        title: 'Bank Management System',
        description:
          'Core banking accounts, deposits, transfers & transaction ledger built in Java as groundwork for Spring Boot & Oracle banking services.',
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
    },
  },
  skills: {
    categories: {
      backend: 'Backend & Databases',
      frontend: 'Frontend',
      tools: 'DevOps & Tools',
      core: 'Core Languages & VCS',
    },
  },
  repos: {
    title: 'GitHub Activity & Repos',
    active: 'Active',
    viewAll: 'All repos',
    updated: 'Updated',
    emptyDesc: 'Source repository on GitHub',
    contributions: 'contributions in the last year',
    recentGraph: 'Recent contribution graph',
  },
  contact: {
    eyebrow: 'Get in Touch',
    title: 'Contact & Guestbook',
    subtitle: 'Send me an email directly about internships or projects, or leave a quick note in the guestbook.',
    formTitle: 'Send a Message',
    nameLabel: 'Your Name',
    emailLabel: 'Your Email',
    messageLabel: 'Your Message',
    namePlaceholder: 'Enter your name',
    emailPlaceholder: 'you@company.com',
    messagePlaceholder: 'Tell me about the internship, role, or project...',
    send: 'Send Message',
    sending: 'Sending...',
    success: 'Message sent! Thanks for reaching out — I will reply promptly.',
    error: 'Could not send message right now. Please email sumpanha1460@gmail.com directly.',
    findMe: 'Find Me',
    copy: 'Copy',
    copied: 'Copied!',
    guestbookTitle: 'Leave a Comment',
    guestbookList: 'Comments',
    commentName: 'Name',
    commentNamePlaceholder: 'Your name or handle',
    commentBody: 'Comment',
    commentPlaceholder: 'Write a quick note, feedback, or say hi...',
    postComment: 'Post Comment',
    justNow: 'Just now',
  },
  footer: {
    rights: 'Sum Panha · Phnom Penh, Cambodia.',
    backToTop: 'Back to top',
  },
}

export default en
