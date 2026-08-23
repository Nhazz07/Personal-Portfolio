import { motion } from 'framer-motion'
import {
  FaReact,
  FaJava,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaAws,
  FaDocker,
  FaGithub,
} from 'react-icons/fa'

import {
  SiSpringboot,
  SiCplusplus,
  SiMysql,
  SiPostgresql,
  SiPhp,
  SiLaravel,
  SiFirebase,
  SiTailwindcss,
  SiVite,
  SiPython,
  SiFigma,
  SiPostman,
} from 'react-icons/si'

const ICONS = {
  React: { icon: FaReact, color: '#61DAFB' },
  Java: { icon: FaJava, color: '#ED8B00' },
  JavaScript: { icon: FaJs, color: '#F7DF1E' },
  HTML: { icon: FaHtml5, color: '#E34F26' },
  CSS: { icon: FaCss3Alt, color: '#1572B6' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06B6D4' },
  Vite: { icon: SiVite, color: '#646CFF' },

  'Spring Boot': { icon: SiSpringboot, color: '#6DB33F' },
  PHP: { icon: SiPhp, color: '#777BB4' },
  Laravel: { icon: SiLaravel, color: '#FF2D20' },
  Firebase: { icon: SiFirebase, color: '#FFCA28' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },

  Python: { icon: SiPython, color: '#3776AB' },
  'C++': { icon: SiCplusplus, color: '#00599C' },

  Git: { icon: FaGitAlt, color: '#F05032' },
  GitHub: { icon: FaGithub, color: '#FFFFFF' },
  Figma: { icon: SiFigma, color: '#F24E1E' },
  Postman: { icon: SiPostman, color: '#FF6C37' },

  AWS: { icon: FaAws, color: '#FF9900' },
  Docker: { icon: FaDocker, color: '#2496ED' },

  'VS Code': { icon: null, color: '#007ACC' },
  'Fedora Linux': { icon: null, color: '#51A2DA' },
}

function SkillItem({ skill }) {
  const technology = ICONS[skill]

  if (!technology) return null

  const Icon = technology.icon

  return (
    <motion.div
      whileHover={{
        scale: 1.08,
        y: -3,
      }}
      className="group flex shrink-0 items-center gap-3"
    >
      {Icon ? (
        <Icon
          size={34}
          style={{
            color: technology.color,
            filter: `drop-shadow(0 0 8px ${technology.color}55)`,
          }}
        />
      ) : (
        <div
          className="flex h-[34px] w-[34px] items-center justify-center rounded-md font-mono text-[8px] font-bold"
          style={{
            color: technology.color,
            border: `1px solid ${technology.color}55`,
          }}
        >
          {skill === 'VS Code' ? 'VS' : 'F'}
        </div>
      )}

      <span className="font-mono text-sm text-mist-muted transition-colors duration-300 group-hover:text-mist">
        {skill}
      </span>

      <span className="ml-5 text-sm text-teal/40">
        ✦
      </span>
    </motion.div>
  )
}

function SkillMarquee({
  skills,
  direction = 'left',
  duration = 20,
}) {
  const repeatedSkills = [...skills, ...skills]

  return (
    <div className="relative">

      {/* Top line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-teal/30 to-transparent" />

      {/* Moving content */}
      <div className="relative overflow-hidden py-7">

        <motion.div
          className="flex w-max items-center gap-12"
          animate={{
            x:
              direction === 'left'
                ? ['0%', '-50%']
                : ['-50%', '0%'],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {repeatedSkills.map((skill, index) => (
            <SkillItem
              key={`${skill}-${index}`}
              skill={skill}
            />
          ))}
        </motion.div>

        {/* Left fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background via-background/70 to-transparent" />

        {/* Right fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background via-background/70 to-transparent" />

      </div>

      {/* Bottom line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet/30 to-transparent" />

    </div>
  )
}

export default SkillMarquee
