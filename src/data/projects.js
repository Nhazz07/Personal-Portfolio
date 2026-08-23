import ReiatsuImage from '../assets/images/Reiatsu.png'
import Portfolio from '../assets/images/portfolio.png'
import ComingSoon from '../assets/images/comingsoon.jpg'
export const PROJECTS = [
  {
    title: 'Personal Portfolio',
    description:
      'This site — a React, Vite, and Tailwind CSS portfolio built from scratch with a component-based architecture and Framer Motion animations.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    image: Portfolio,
    github: '#',
    demo: '#',
  },
  {
    title: 'Anteiku Shop Dashboard',
    description:
      'An admin dashboard for an anime merchandise business, managing inventory, orders, and product listings sourced from 1688.com for the Cambodian market.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
     image:ComingSoon,
    github: '#',
    demo: '#',
  },
  {
    title: 'Reiatsu',
    description:
      'An anime fan site pulling live series data from the Jikan API, with search, filtering, and a browsable catalogue of shows and characters.',
    tech: ['React', 'Tailwind CSS', 'Jikan API'],
     image: ReiatsuImage,
    github: 'https://github.com/Nhazz07/Reiatsu-Project',
    demo: 'https://reiatsu-project-rvei.vercel.app/',
  },
  {
    title: 'Student Grade Management System',
    description:
      'A Java OOP application for recording students, computing grades, and managing academic records through a clean class-based structure.',
    tech: ['Java', 'OOP'],
     image: ComingSoon,
    github: '#',
    demo: '#',
  },
  {
    title: 'Bank Management System',
    description:
      'A Java console application modeling core banking operations — account creation, deposits, withdrawals, and transaction history — as groundwork for backend banking-domain work.',
    tech: ['Java', 'OOP'],
     image: ComingSoon,
    github: '#',
    demo: '#',
  },
  {
    title: 'Hotel Booking Database',
    description:
      'A relational database design and Java application for managing room bookings, guests, and reservations with normalized MySQL schemas.',
    tech: ['Java', 'MySQL'],
      image: ComingSoon,
    github: '#',
    demo: '#',
  },
]
