import { motion } from 'framer-motion'
import { ArrowRight, FileDown } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/social'
import { useTypewriter } from '../../hooks/useTypewriter'
import HeroBackground from './HeroBackground'
import Gin from '../../assets/images/gin.jpg'

const ROLES = [
  'Full Stack Developer',
  'Java & Spring Boot Learner',
  'React Developer',
  'UX/UI Designer',
  'Aspiring Banking-Industry Engineer',
]

function Hero() {
  const typedRole = useTypewriter(ROLES)

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28"
    >
      {/* Floating technology background */}
      <HeroBackground />

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-electric/25 blur-[100px]" />

        <div className="absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-violet/25 blur-[110px]" />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-10 text-center">

        {/* Greeting */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-full px-4 py-1.5 font-mono text-xs text-mist-muted"
        >
          Hey, I'm
        </motion.span>

        {/* Profile Image */}
        <motion.img
          src={Gin}
          alt="Nhazz"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="h-44 w-44 rounded-full border-4 border-electric object-cover shadow-2xl"
        />

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl font-semibold tracking-tight text-mist sm:text-6xl md:text-7xl"
        >
          <span className="text-gradient font-serif">
            Sum Panha
          </span>
        </motion.h1>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex h-8 items-center font-mono text-base text-mist-muted sm:text-lg"
        >
          {typedRole}

          <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-teal" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-xl text-sm text-mist-muted sm:text-base"
        >
          Software Engineering student at Limkokwing University, building
          backend systems with Java and Spring Boot while sharpening
          full-stack skills with React — aiming for a banking-industry
          internship.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 rounded-full bg-linear-to-r from-electric to-violet px-6 py-3 text-sm font-medium text-mist transition-transform hover:scale-[1.03]"
          >
            <FileDown size={16} />
            Resume
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-mist transition-colors hover:border-violet"
          >
            Contact Me
            <ArrowRight size={16} />
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-4"
        >
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-mist-muted transition-colors hover:border-border-strong hover:text-mist"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Hero
