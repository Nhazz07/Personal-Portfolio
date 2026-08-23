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
  SiGithub,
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
  GitHub: { icon: SiGithub, color: '#FFFFFF' },
  'VS Code': { icon: null, color: '#007ACC' },
  'Fedora Linux': { icon: null, color: '#51A2DA' },
  Figma: { icon: SiFigma, color: '#F24E1E' },
  Postman: { icon: SiPostman, color: '#FF6C37' },
  AWS: { icon: FaAws, color: '#FF9900' },
  Docker: { icon: FaDocker, color: '#2496ED' },
}

function SkillCard({ category, skills, delay }) {
  return (
    <div className="mb-12">
      {/* Category */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="mb-6 text-center font-mono text-xs uppercase tracking-[0.3em] text-teal"
      >
        {category}
      </motion.h3>

      {/* Logo row */}
      <div className="flex flex-wrap items-center justify-center gap-10">
        {skills.map((skill, index) => {
          const technology = ICONS[skill]

          if (!technology) return null

          const Icon = technology.icon

          return (
            <motion.div
              key={skill}
              initial={{
                opacity: 0,
                y: 20,
                scale: 0.8,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: delay + index * 0.08,
              }}
              whileHover={{
                y: -6,
                scale: 1.08,
              }}
              className="group flex min-w-20 flex-col items-center gap-3"
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-300 group-hover:border-white/10"
                style={{
                  boxShadow: `0 0 0 rgba(0,0,0,0)`,
                }}
              >
                {Icon ? (
                  <Icon
                    size={38}
                    style={{
                      color: technology.color,
                      filter: `drop-shadow(0 0 8px ${technology.color}55)`,
                    }}
                  />
                ) : (
                  <span
                    className="text-center font-mono text-[10px] font-bold"
                    style={{ color: technology.color }}
                  >
                    {skill}
                  </span>
                )}
              </div>

              <span className="text-xs text-mist-muted transition-colors group-hover:text-mist">
                {skill}
              </span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default SkillCard
