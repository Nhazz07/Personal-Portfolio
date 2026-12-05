import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../../data/services'
import RevealOnScroll from '../UI/RevealOnScroll'
import SectionHeading from '../UI/SectionHeading'
import { useLanguage } from '../../hooks/useLanguage'

function Services({ onSelectProjectCategory }) {
  const { t } = useLanguage()
  const translatedItems = t('services.items')

  return (
    <section id="services" className="relative overflow-hidden px-6 py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('services.eyebrow')}
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, projectCategory }, i) => (
            <RevealOnScroll
              key={translatedItems[i].title}
              delay={(i % 3) * 0.06}
              className="glass group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-[0_0_35px_rgba(139,92,246,0.12)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-violet/10 blur-3xl"
              />

              <span className="absolute right-5 top-5 font-mono text-xs text-mist-muted/50">
                {String(i + 1).padStart(2, '0')}
              </span>

              <div>
                {/* Icon */}
                <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-electric to-violet shadow-lg shadow-violet/20 transition-transform duration-300 group-hover:scale-105">
                  <Icon size={19} className="text-white" />
                </div>

                <h3 className="font-display text-lg font-semibold text-mist">
                  {translatedItems[i].title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-mist-muted">
                  {translatedItems[i].description}
                </p>
              </div>

              <a
                href="#projects"
                onClick={() => onSelectProjectCategory?.(projectCategory)}
                className="group/link mt-5 inline-flex items-center gap-2 text-sm font-medium text-violet transition-colors hover:text-electric"
              >
                {t('services.relatedProjects')}
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover/link:translate-x-1"
                />
              </a>

              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-0 bg-linear-to-r from-electric via-violet to-transparent transition-all duration-500 group-hover:w-full"
              />
            </RevealOnScroll>
          ))}
        </div>

        {/* Bottom Statement */}
        <RevealOnScroll
          delay={0.15}
          className="glass relative mt-10 overflow-hidden rounded-2xl p-8 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-violet/10 blur-3xl"
          />

          <div className="relative">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
              {t('services.alwaysLearning')}
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold text-mist sm:text-2xl">
              {t('services.statementTitle')}
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-mist-muted">
              {t('services.statement')}
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

export default Services
