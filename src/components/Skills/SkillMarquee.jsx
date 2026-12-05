import { motion } from 'framer-motion'
import { SKILL_ICONS } from './skillIcons'

function SkillItem({ skill }) {
  const technology = SKILL_ICONS[skill]
  if (!technology) return null

  const Icon = technology.icon

  return (
    <div className="group flex shrink-0 items-center gap-2.5 text-mist">
      <Icon
        size={24}
        style={technology.color === 'currentColor' ? undefined : { color: technology.color }}
        aria-hidden="true"
      />
      <span className="font-mono text-xs text-mist-muted transition-colors duration-200 group-hover:text-mist">
        {skill}
      </span>
      <span aria-hidden="true" className="ml-4 text-xs text-teal/50">
        ✦
      </span>
    </div>
  )
}

function SkillMarquee({ skills, direction = 'left', duration = 26 }) {
  const repeatedSkills = [...skills, ...skills]

  return (
    <div className="relative">
      <div className="h-px w-full bg-linear-to-r from-transparent via-teal/30 to-transparent" />

      <div className="relative overflow-hidden py-5">
        <motion.div
          className="flex w-max items-center gap-8"
          animate={{
            x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {repeatedSkills.map((skill, index) => (
            <SkillItem key={`${skill}-${index}`} skill={skill} />
          ))}
        </motion.div>

        {/* Properly themed edge fades using --color-ink */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-ink via-ink/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-ink via-ink/80 to-transparent"
        />
      </div>

      <div className="h-px w-full bg-linear-to-r from-transparent via-violet/30 to-transparent" />
    </div>
  )
}

export default SkillMarquee
