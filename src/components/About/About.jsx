import {
  GraduationCap,
  Sparkles,
  Target,
  Rocket,
  ArrowRight,
  Code2,
} from 'lucide-react'
import { FaJava, FaReact } from 'react-icons/fa'
import { SiCplusplus, SiSpringboot } from 'react-icons/si'
import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import { useLanguage } from '../../hooks/useLanguage'

const CARDS = [
  { icon: GraduationCap },
  { icon: Target },
  { icon: Sparkles },
  { icon: Rocket },
]

const TECHNOLOGIES = [
  { name: 'Java', icon: FaJava, color: '#ED8B00' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
  { name: 'React', icon: FaReact, color: '#61DAFB' },
  { name: 'C++', icon: SiCplusplus, color: '#00599C' },
]

function About() {
  const { t } = useLanguage()
  const aboutCards = t('about.cards')

  return (
    <section id="about" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Main About Card */}
          <RevealOnScroll className="glass relative flex flex-col justify-between overflow-hidden rounded-2xl p-8">
            {/* Subtle code background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-6 hidden select-none font-mono text-xs leading-6 text-violet/50 sm:block"
            >
              <div>&lt;developer&gt;</div>
              <div className="pl-4">build();</div>
              <div className="pl-4">learn();</div>
              <div className="pl-4">repeat();</div>
              <div>&lt;/developer&gt;</div>
            </div>

            <div>
              {/* Developer Header */}
              <div className="relative mb-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-electric to-violet shadow-lg shadow-violet/20">
                    <Code2 size={22} className="text-white" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-mist">
                      Sum Panha
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">
                      {t('about.student')}
                    </p>
                  </div>
                </div>

                {/* Technology Icons */}
                <div className="mt-6 flex items-center gap-3">
                  {TECHNOLOGIES.map((tech) => {
                    const Icon = tech.icon
                    return (
                      <div
                        key={tech.name}
                        title={tech.name}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-ink-soft/60 transition-transform duration-200 hover:-translate-y-1"
                      >
                        <Icon size={20} style={{ color: tech.color }} aria-hidden="true" />
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Divider */}
              <div className="mb-7 h-px bg-linear-to-r from-electric/40 via-violet/30 to-transparent" />

              {/* About Text */}
              <div className="relative">
                <p className="text-sm leading-relaxed text-mist-muted sm:text-base">
                  {t('about.paragraphs.0')}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-mist-muted sm:text-base">
                  {t('about.paragraphs.1')}
                </p>
              </div>
            </div>

            <a
              href="#experience"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-violet transition-colors hover:text-electric"
            >
              {t('about.viewJourney')}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </RevealOnScroll>

          {/* Journey Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {CARDS.map(({ icon: Icon }, i) => (
              <RevealOnScroll
                key={aboutCards[i].title}
                delay={i * 0.08}
                className="glass rounded-2xl p-6 transition-colors hover:border-violet/30"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-electric to-violet shadow-md shadow-violet/20">
                  <Icon size={18} className="text-white" />
                </div>

                <h3 className="mb-1.5 font-display text-base font-semibold text-mist">
                  {aboutCards[i].title}
                </h3>

                <p className="text-sm leading-relaxed text-mist-muted">
                  {aboutCards[i].text}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
