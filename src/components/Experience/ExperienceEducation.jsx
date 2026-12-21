import { motion } from 'framer-motion'
import { ArrowUpRight, Award, BookOpen, Code2, GraduationCap, Server } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'

const EDU_ICONS = [GraduationCap, Award]
const EXP_ICONS = [Server, BookOpen, Code2]

function ExperienceEducation({ onSelectExperienceCategory }) {
  const { t } = useLanguage()
  const education = t('timeline.education')
  const experience = t('timeline.experience')

  return (
    <section className="relative px-6 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-14">
        {/* Left: Education */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t('timeline.educationTitle')}
          </h2>

          <div className="mt-7 divide-y divide-white/10">
            {education.map((item, idx) => {
              const Icon = EDU_ICONS[idx] || GraduationCap
              return (
                <motion.div
                  key={item.school}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex items-start justify-between gap-4 py-5 first:pt-0"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#38bdf8]">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.school}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-200">
                        {item.program}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-xs text-slate-400">
                    {item.period}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Right: Experience (clickable to jump to related projects) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t('timeline.experienceTitle')}
          </h2>

          <div className="mt-7 divide-y divide-white/10">
            {experience.map((item, idx) => {
              const Icon = EXP_ICONS[idx] || Code2
              return (
                <motion.a
                  key={item.org}
                  href="#portfolio"
                  onClick={() => onSelectExperienceCategory?.(item.projectCategory)}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group flex items-start justify-between gap-4 rounded-xl py-5 transition-colors first:pt-0 hover:bg-white/[0.02]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#38bdf8] transition-colors group-hover:border-[#67e8f9]/60 group-hover:bg-cobalt/25 group-hover:text-white">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-semibold text-white transition-colors group-hover:text-[#67e8f9]">
                          {item.org}
                        </h3>
                        <ArrowUpRight
                          size={14}
                          className="text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#67e8f9]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-slate-200">
                        {item.role}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-xs text-slate-400">
                    {item.period}
                  </span>
                </motion.a>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceEducation
