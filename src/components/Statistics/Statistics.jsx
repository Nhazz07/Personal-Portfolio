import RevealOnScroll from '../UI/RevealOnScroll'
import { STATISTICS } from '../../data/statistics'
import { useLanguage } from '../../hooks/useLanguage'
import { useCountUp } from '../../hooks/useCountUp'

function StatItem({ icon: Icon, value, label, delay }) {
  const { ref, value: animatedValue } = useCountUp(value, { duration: 1200 })

  return (
    <RevealOnScroll
      delay={delay}
      className="group flex flex-col items-center justify-center p-6 text-center sm:p-8"
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-violet/30 bg-violet/10 transition-all duration-300 group-hover:border-violet/50 group-hover:bg-violet/15">
        <Icon
          size={20}
          className="text-violet transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <span
        ref={ref}
        className="font-display text-3xl font-bold text-gradient sm:text-4xl"
      >
        {animatedValue}+
      </span>

      <span className="mt-2 text-xs text-mist-muted sm:text-sm">
        {label}
      </span>
    </RevealOnScroll>
  )
}

function Statistics() {
  const { t } = useLanguage()
  const labels = t('statistics')

  return (
    <section className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll className="glass overflow-hidden rounded-2xl">
          <div className="grid grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
            {STATISTICS.map(({ icon, value }, i) => (
              <StatItem
                key={labels[i]}
                icon={icon}
                value={value}
                label={labels[i]}
                delay={i * 0.06}
              />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  )
}

export default Statistics
