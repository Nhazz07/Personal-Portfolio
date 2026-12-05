import { GraduationCap } from 'lucide-react'
import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import { EDUCATION } from '../../data/education'
import { useLanguage } from '../../hooks/useLanguage'

function Education() {
  const { t } = useLanguage()
  const translatedItems = t('education.items')

  return (
    <section id="education" className="px-6 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('education.eyebrow')}
          title={t('education.title')}
          subtitle={t('education.subtitle')}
        />

        {/* Education Timeline (reverse-chronological) */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-5 top-0 z-0 w-[2px] bg-violet/60 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="relative z-10 space-y-10 lg:space-y-14">
            {EDUCATION.map((item, i) => {
              const translatedItem = translatedItems[item.id]
              const isLeft = i % 2 === 0

              return (
                <div
                  key={item.id}
                  className="relative lg:grid lg:grid-cols-2 lg:gap-16"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-10 z-20 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-violet bg-ink shadow-[0_0_15px_rgba(139,92,246,0.5)] lg:left-1/2"
                  >
                    <div className="h-2 w-2 rounded-full bg-violet" />
                  </div>

                  {/* Education Card */}
                  <RevealOnScroll
                    delay={i * 0.08}
                    className={`glass group relative ml-10 overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/35 sm:p-7 lg:ml-0 lg:p-8 ${
                      isLeft ? 'lg:col-start-1' : 'lg:col-start-2'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-20 h-40 w-40 rounded-full bg-violet/10 blur-3xl ${
                        isLeft ? '-left-20' : '-right-20'
                      }`}
                    />

                    <div className="relative">
                      <span className="inline-flex rounded-lg border border-teal/25 bg-teal/10 px-3 py-1 font-mono text-xs font-medium text-teal">
                        {item.period}
                      </span>
                    </div>

                    <div className="relative mt-5 flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet/30 bg-linear-to-br from-electric/10 to-violet/10">
                        <GraduationCap size={23} className="text-violet" />
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-semibold text-mist">
                          {translatedItem.degree}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-violet">
                          {item.institution}
                        </p>
                      </div>
                    </div>

                    <div className="relative my-5 h-px bg-linear-to-r from-border via-violet/25 to-transparent" />

                    <p className="relative text-sm leading-7 text-mist-muted sm:text-base">
                      {translatedItem.description}
                    </p>
                  </RevealOnScroll>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
