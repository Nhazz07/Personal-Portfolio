import { motion } from 'framer-motion'
import {
  FaAws,
  FaCss3Alt,
  FaHtml5,
  FaJava,
  FaJs,
  FaReact,
} from 'react-icons/fa'
import {
  SiCplusplus,
  SiSpringboot,
} from 'react-icons/si'

const technologies = [
  {
    name: 'React',
    icon: FaReact,
    color: '#61DAFB',
    desktop: { x: '8%', y: '18%' },
    mobile: { x: '5%', y: '14%' },
    delay: 0,
    size: 42,
    mobileSize: 30,
  },
  {
    name: 'Java',
    icon: FaJava,
    color: '#ED8B00',
    desktop: { x: '25%', y: '12%' },
    mobile: { x: '78%', y: '16%' },
    delay: 1.5,
    size: 40,
    mobileSize: 28,
  },
  {
    name: 'AWS',
    icon: FaAws,
    color: '#FF9900',
    desktop: { x: '80%', y: '18%' },
    mobile: { x: '88%', y: '35%' },
    delay: 2.5,
    size: 40,
    mobileSize: 28,
  },
  {
    name: 'JavaScript',
    icon: FaJs,
    color: '#F7DF1E',
    desktop: { x: '5%', y: '52%' },
    mobile: { x: '4%', y: '48%' },
    delay: 3,
    size: 38,
    mobileSize: 28,
  },
  {
    name: 'Spring Boot',
    icon: SiSpringboot,
    color: '#6DB33F',
    desktop: { x: '78%', y: '48%' },
    mobile: { x: '86%', y: '58%' },
    delay: 1,
    size: 40,
    mobileSize: 28,
  },
  {
    name: 'C++',
    icon: SiCplusplus,
    color: '#00599C',
    desktop: { x: '15%', y: '78%' },
    mobile: { x: '8%', y: '78%' },
    delay: 2,
    size: 40,
    mobileSize: 28,
  },
  {
    name: 'HTML',
    icon: FaHtml5,
    color: '#E34F26',
    desktop: { x: '82%', y: '76%' },
    mobile: { x: '82%', y: '78%' },
    delay: 3.5,
    size: 40,
    mobileSize: 28,
  },
  {
    name: 'CSS',
    icon: FaCss3Alt,
    color: '#1572B6',
    desktop: { x: '28%', y: '88%' },
    mobile: { x: '45%', y: '88%' },
    delay: 4,
    size: 38,
    mobileSize: 26,
  },
]

function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {technologies.map((tech) => {
        const Icon = tech.icon

        return (
          <motion.div
            key={tech.name}
            className="absolute flex flex-col items-center gap-1.5 sm:gap-2"
            style={{
              left: tech.desktop.x,
              top: tech.desktop.y,
            }}
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: [0, 0.45, 0.45, 0],
              scale: [0.8, 1, 1, 0.9],
              y: [10, -5, -10, -15],
            }}
            transition={{
              duration: 6,
              delay: tech.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              times: [0, 0.16, 0.7, 1],
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm sm:h-14 sm:w-14 sm:rounded-2xl">
              <Icon
                size={tech.mobileSize}
                className="sm:hidden"
                style={{ color: tech.color }}
              />

              <Icon
                size={tech.size}
                className="hidden sm:block"
                style={{ color: tech.color }}
              />
            </div>

            <span className="font-mono text-[8px] text-mist-muted/50 sm:text-[10px]">
              {tech.name}
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}

export default HeroBackground
