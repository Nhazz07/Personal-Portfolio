import ReiatsuImage from '../assets/images/Reiatsu.webp'

export const PROJECT_CATEGORIES = ['all', 'backend', 'fullstack', 'frontend']

export const PROJECTS = [
  {
    id: 'bank-system',
    category: 'backend',
    status: 'backend',
    visual: 'bank-api',
    tech: ['Java', 'OOP', 'Spring Boot'],
    github: null,
    demo: null,
  },
  {
    id: 'reiatsu',
    category: 'frontend',
    status: 'live',
    visual: 'image',
    image: ReiatsuImage,
    tech: ['React', 'Tailwind CSS', 'Jikan API'],
    github: 'https://github.com/Nhazz07/Reiatsu-Project',
    demo: 'https://reiatsu-project-rvei.vercel.app/',
  },
  {
    id: 'anteiku-dashboard',
    category: 'fullstack',
    status: 'inProgress',
    visual: 'dashboard',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    github: null,
    demo: null,
  },
  {
    id: 'hotel-db',
    category: 'backend',
    status: 'backend',
    visual: 'hotel-erd',
    tech: ['Java', 'MySQL', 'SQL'],
    github: null,
    demo: null,
  },
  {
    id: 'student-system',
    category: 'frontend',
    status: 'inProgress',
    visual: 'student-ui',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    github: null,
    demo: null,
  },
  {
    id: 'portfolio',
    category: 'frontend',
    status: 'live',
    visual: 'portfolio-ui',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/Nhazz07',
    demo: null,
  },
]
