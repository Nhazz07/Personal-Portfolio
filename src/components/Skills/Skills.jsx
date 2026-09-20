import SectionHeading from '../UI/SectionHeading'
import SkillMarquee from './SkillMarquee'
import { SKILL_GROUPS } from '../../data/skills'
import { useLanguage } from '../../context/LanguageContext'

function Skills() {
  const { t } = useLanguage()
  // Combine all skills from your existing skill groups
  const allSkills = [
    ...new Set(
      SKILL_GROUPS.flatMap((group) => group.skills)
    ),
  ]

  // Split them into two rows
  const firstRow = allSkills.slice(0, Math.ceil(allSkills.length / 2))
  const secondRow = allSkills.slice(Math.ceil(allSkills.length / 2))

  return (
    <section
      id="skills"
      className="overflow-hidden px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">

        <SectionHeading
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="relative mt-16 space-y-8">

          {/* First moving line */}
          <SkillMarquee
            skills={firstRow}
            direction="left"
            duration={18}
          />

          {/* Second moving line */}
          <SkillMarquee
            skills={secondRow}
            direction="right"
            duration={22}
          />

          {/* Left fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-background to-transparent" />

          {/* Right fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-background to-transparent" />

        </div>

      </div>
    </section>
  )
}

export default Skills
