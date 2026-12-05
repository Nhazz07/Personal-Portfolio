import { Quote } from 'lucide-react'
import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import { useLanguage } from '../../hooks/useLanguage'

function getInitials(fullName) {
  const cleaned = fullName.replace(/^(Mr\.|Ms\.|Mrs\.|Dr\.|Prof\.)\s+/i, '').trim()
  const parts = cleaned.split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  return parts
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')
}

function Testimonials() {
  const { t } = useLanguage()
  const items = t('testimonials.items')

  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <section id="testimonials" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <RevealOnScroll
              key={`${item.name}-${i}`}
              delay={i * 0.08}
              className="glass flex flex-col rounded-2xl p-6"
            >
              <Quote size={20} className="mb-3 text-violet" />
              <p className="flex-1 text-sm italic leading-relaxed text-mist-muted">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-electric to-violet font-display text-xs font-semibold text-white">
                  {getInitials(item.name || '')}
                </div>
                <div>
                  <p className="text-sm font-medium text-mist">{item.name}</p>
                  <p className="text-xs text-mist-muted">{item.role}</p>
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
