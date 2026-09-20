import { Quote } from 'lucide-react'
import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import { TESTIMONIALS } from '../../data/testimonials'
import { useLanguage } from '../../context/LanguageContext'

function Testimonials() {
  const { t } = useLanguage()
  const translatedItems = t('testimonials.items')

  return (
    <section id="testimonials" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map(({ name }, i) => (
            <RevealOnScroll
              key={name + i}
              delay={i * 0.08}
              className="glass flex flex-col rounded-2xl p-6"
            >
              <Quote size={20} className="mb-3 text-violet" />
              <p className="flex-1 text-sm italic leading-relaxed text-mist-muted">
                "{translatedItems[i].quote}"
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet font-display text-xs text-mist">
                  {name.slice(0, 1)}
                </div>
                <div>
                  <p className="text-sm font-medium text-mist">{name}</p>
                  <p className="text-xs text-mist-muted">{translatedItems[i].role}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
