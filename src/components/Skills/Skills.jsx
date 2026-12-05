import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import SkillMarquee from './SkillMarquee'
import { SKILL_ICONS } from './skillIcons'
import { SKILL_GROUPS } from '../../data/skills'
import { useLanguage } from '../../hooks/useLanguage'

function Skills() {
  const { t } = useLanguage()
  const allSkills = SKILL_GROUPS.flatMap((group) => group.skills)

  return (
    <section id="skills" className="overflow-hidden px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        {/* Categorized scannable grid for quick recruiter review */}
        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <RevealOnScroll
              key={group.key}
              delay={groupIndex * 0.06}
              className="glass rounded-2xl p-6 transition-colors hover:border-violet/30"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
                  {t(`skills.categories.${group.key}`)}
                </h3>
                <span className="font-mono text-[11px] text-mist-faint">
                  {group.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => {
                  const tech = SKILL_ICONS[skill]
                  const Icon = tech?.icon

                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-ink-soft/60 px-3 py-2 text-xs font-medium text-mist transition-all duration-200 hover:-translate-y-0.5 hover:border-violet/40"
                    >
                      {Icon && (
                        <Icon
                          size={16}
                          style={
                            tech.color === 'currentColor'
                              ? undefined
                              : { color: tech.color }
                          }
                          aria-hidden="true"
                        />
                      )}
                      <span>{skill}</span>
                    </span>
                  )
                })}
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Subtle continuous strip below with fixed ink edge fades */}
        <div className="mt-10">
          <SkillMarquee skills={allSkills} direction="left" duration={28} />
        </div>
      </div>
    </section>
  )
}

export default Skills
