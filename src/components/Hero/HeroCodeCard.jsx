import { motion } from 'framer-motion'
import { FaDocker, FaJava, FaReact } from 'react-icons/fa'
import { SiMysql, SiPostgresql, SiSpringboot } from 'react-icons/si'
import Profile from '../../assets/images/profile.jpg'
import { useLanguage } from '../../hooks/useLanguage'

const CORE_STACK = [
  { name: 'Java', icon: FaJava, color: '#ED8B00' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { name: 'React', icon: FaReact, color: '#61DAFB' },
  { name: 'Docker', icon: FaDocker, color: '#2496ED' },
]

function HeroCodeCard() {
  const { t } = useLanguage()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="glass relative overflow-hidden rounded-3xl p-5 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-6"
    >
      {/* Subtle inner glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet/15 blur-3xl" />

      {/* Developer identity header */}
      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative rounded-full bg-linear-to-br from-electric to-violet p-[2.5px] shadow-[0_0_24px_rgba(79,107,255,0.35)]">
            <div className="relative h-14 w-14 overflow-hidden rounded-full bg-ink sm:h-16 sm:w-16">
              <img
                src={Profile}
                alt={t('hero.imageAlt')}
                className="h-full w-full object-cover object-top saturate-[0.82] contrast-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/15" />
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold leading-tight text-mist">
              Sum Panha
            </h2>
            <p className="mt-0.5 text-xs text-mist-muted">
              {t('hero.cardSubtitle')}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 font-mono text-[11px] font-medium text-teal">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
          {t('hero.available')}
        </span>
      </div>

      {/* Syntax-highlighted Spring Boot code window (always dark IDE theme for crisp contrast) */}
      <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f1a] text-left shadow-inner">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          </div>
          <span className="font-mono text-[11px] text-[#9ca3af]">
            TransferController.java
          </span>
          <span className="font-mono text-[10px] text-[#38e1c6]">REST</span>
        </div>

        <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[11px] leading-6 text-[#e5e7eb] sm:text-xs">
          <code>
            <span className="text-[#c084fc]">@RestController</span>
            {'\n'}
            <span className="text-[#c084fc]">@RequestMapping</span>
            <span className="text-[#94a3b8]">(</span>
            <span className="text-[#38e1c6]">&quot;/api/v1/transfers&quot;</span>
            <span className="text-[#94a3b8]">)</span>
            {'\n'}
            <span className="text-[#60a5fa]">public class</span>{' '}
            <span className="text-[#fbbf24]">TransferController</span>{' '}
            <span className="text-[#94a3b8]">{'{'}</span>
            {'\n\n'}
            {'  '}
            <span className="text-[#c084fc]">@PostMapping</span>
            {'\n'}
            {'  '}
            <span className="text-[#60a5fa]">public</span>{' '}
            <span className="text-[#fbbf24]">ResponseEntity</span>
            <span className="text-[#94a3b8]">&lt;</span>
            <span className="text-[#fbbf24]">Receipt</span>
            <span className="text-[#94a3b8]">&gt;</span>{' '}
            <span className="text-[#93c5fd]">send</span>
            <span className="text-[#94a3b8]">(</span>
            {'\n'}
            {'      '}
            <span className="text-[#c084fc]">@Valid</span>{' '}
            <span className="text-[#fbbf24]">TransferReq</span> req
            {'\n'}
            {'  '}
            <span className="text-[#94a3b8]">) {'{'}</span>
            {'\n'}
            {'    '}
            <span className="text-[#60a5fa]">return</span> ResponseEntity.
            <span className="text-[#93c5fd]">ok</span>(service.
            <span className="text-[#93c5fd]">run</span>(req));
            {'\n'}
            {'  '}
            <span className="text-[#94a3b8]">{'}'}</span>
            {'\n'}
            <span className="text-[#94a3b8]">{'}'}</span>
          </code>
        </pre>

        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-[#38e1c6]">
          <span>{t('hero.codeStatus')}</span>
          <span className="text-[#8b8fa8]">UTF-8</span>
        </div>
      </div>

      {/* Core stack pills */}
      <div className="relative mt-4 flex flex-wrap gap-2">
        {CORE_STACK.map(({ name, icon: Icon, color }) => (
          <span
            key={name}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ink-soft/70 px-3 py-1 font-mono text-[11px] text-mist-muted transition-colors hover:border-border-strong hover:text-mist"
          >
            <Icon size={13} style={{ color }} aria-hidden="true" />
            {name}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default HeroCodeCard
