import { SKILL_GROUPS } from '../../data/skills'
import { SKILL_ICONS } from './skillIcons'
import SkillMarquee from './SkillMarquee'
import { useLanguage } from '../../hooks/useLanguage'

function Skills() {
  const { t } = useLanguage()
  const allSkills = SKILL_GROUPS.flatMap((group) => group.skills)

  return (
    <section id="skills" className="scroll-mt-20 overflow-hidden px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
            {t('skills.eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-mist sm:text-3xl">
            {t('skills.title')}
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-mist-muted">
            {t('skills.subtitle')}
          </p>
        </div>

        {/* Clean 2x2 Categorized Icon Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.key}
              className="glass rounded-2xl p-5 transition-colors hover:border-violet/35"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-teal">
                  {t(`skills.categories.${group.key}`)}
                </h3>
                <span className="font-mono text-[11px] text-mist-faint">
                  {group.skills.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const tech = SKILL_ICONS[skill]
                  const Icon = tech?.icon

                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-ink-soft/70 px-3 py-1.5 text-xs font-medium text-mist transition-colors hover:border-violet/45"
                    >
                      {Icon && (
                        <Icon
                          size={15}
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
            </div>
          ))}
        </div>

        {/* Running Languages & Tools Strip (pauses smoothly on hover) */}
        <SkillMarquee skills={allSkills} />
      </div>
    </section>
  )
}

export default Skills
