import { motion } from 'framer-motion'
import { Code2, FolderKanban } from 'lucide-react'
import SolarSystem from '../../assets/images/solar.png'
import ReiatsuImage from '../../assets/images/Reiatsu.webp'
import { useLanguage } from '../../hooks/useLanguage'

const FOLDER_ICONS = {
  projects: FolderKanban,
  skills: Code2,
}

function FolderCardsPreview({ folderId }) {
  if (folderId === 'projects') {
    return (
      <>
        <div className="absolute bottom-10 left-3 h-24 w-28 -rotate-10 overflow-hidden rounded-lg border border-white/20 bg-[#0f172a] shadow-xl transition-all duration-300 group-hover:-translate-x-2.5 group-hover:-translate-y-7 group-hover:-rotate-16">
          <img src={SolarSystem} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute bottom-11 left-1/2 h-24 w-28 -translate-x-1/2 overflow-hidden rounded-lg border border-white/25 bg-[#111b2e] shadow-xl transition-all duration-300 group-hover:-translate-y-10">
          <img src={ReiatsuImage} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute bottom-10 right-3 flex h-24 w-28 rotate-10 flex-col justify-between rounded-lg border border-[#38bdf8]/45 bg-[#0b1324] p-2.5 shadow-xl transition-all duration-300 group-hover:translate-x-2.5 group-hover:-translate-y-7 group-hover:rotate-16">
          <span className="font-mono text-[8px] font-semibold text-[#67e8f9]">EDUNITY</span>
          <div className="space-y-1">
            <div className="h-1.5 w-16 rounded bg-[#2563eb]/85" />
            <div className="h-1.5 w-12 rounded bg-[#38bdf8]/40" />
          </div>
          <span className="font-mono text-[8px] text-slate-300">Free Learning</span>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="absolute bottom-10 left-3 flex h-24 w-28 -rotate-10 flex-col justify-between rounded-lg border border-[#3b82f6]/30 bg-[#0f172a] p-2.5 shadow-xl transition-all duration-300 group-hover:-translate-x-2.5 group-hover:-translate-y-7 group-hover:-rotate-16">
        <span className="font-mono text-[8px] text-[#60a5fa]">JAVA / SQL</span>
        <span className="font-display text-[10px] font-semibold text-white">Backend Stack</span>
        <span className="font-mono text-[7.5px] text-slate-400">Spring · Oracle</span>
      </div>
      <div className="absolute bottom-11 left-1/2 flex h-24 w-28 -translate-x-1/2 flex-col justify-between rounded-lg border border-[#67e8f9]/45 bg-[#0c1424] p-2.5 shadow-xl transition-all duration-300 group-hover:-translate-y-10">
        <span className="font-mono text-[8px] text-[#67e8f9]">@Nhazz07</span>
        <span className="font-display text-sm font-bold text-white">600+</span>
        <span className="font-mono text-[7.5px] text-slate-300">GitHub Commits</span>
      </div>
      <div className="absolute bottom-10 right-3 flex h-24 w-28 rotate-10 flex-col justify-between rounded-lg border border-[#38bdf8]/35 bg-[#0f172a] p-2.5 shadow-xl transition-all duration-300 group-hover:translate-x-2.5 group-hover:-translate-y-7 group-hover:rotate-16">
        <span className="font-mono text-[8px] text-[#38bdf8]">FRONTEND</span>
        <span className="font-display text-[10px] font-semibold text-white">React &amp; Vite</span>
        <span className="font-mono text-[7.5px] text-slate-400">Tailwind v4</span>
      </div>
    </>
  )
}

function FolderShowcase({ onSelectTab }) {
  const { t } = useLanguage()
  const folders = t('folders.items')

  return (
    <section className="relative px-6 pb-20 pt-12 sm:pb-28 sm:pt-16">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#38bdf8]">
            {t('folders.eyebrow')}
          </p>
          <p className="mt-2 text-xs text-slate-400 sm:text-sm">
            {t('folders.hint')}
          </p>
        </motion.div>

        {/* 2 Interactive Skeuomorphic 3D Dark Glass Folders */}
        <div className="grid gap-12 sm:grid-cols-2 sm:gap-10">
          {folders.map((folder, idx) => {
            const Icon = FOLDER_ICONS[folder.id] || FolderKanban
            return (
              <motion.a
                key={folder.id}
                href="#portfolio"
                onClick={() => onSelectTab?.(folder.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="folder-perspective group relative mx-auto block w-full max-w-[290px] pt-10 focus-visible:outline-2 focus-visible:outline-cobalt"
              >
                {/* Back folder tab */}
                <div className="relative h-44 w-full">
                  <div className="absolute left-0 top-0 h-7 w-24 rounded-t-xl border border-b-0 border-white/15 bg-[#182235]" />
                  <div className="absolute inset-x-0 bottom-0 top-4 rounded-2xl rounded-tl-none border border-white/15 bg-gradient-to-b from-[#172236] to-[#0f1728] shadow-[0_18px_45px_rgba(0,0,0,0.5)] transition-colors duration-300 group-hover:border-[#38bdf8]/40" />

                  {/* Miniature fanned cards inside the folder */}
                  <FolderCardsPreview folderId={folder.id} />

                  {/* Front dark frosted glass flap with 3D open-on-hover tilt */}
                  <div className="absolute inset-x-0 bottom-0 top-14 flex origin-bottom flex-col justify-between rounded-2xl border border-white/20 bg-gradient-to-b from-[#1d2b45]/82 via-[#121c30]/88 to-[#0b1322]/94 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md transition-transform duration-300 ease-out group-hover:[transform:rotateX(-22deg)_translateY(4px)]">
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#080d17]/70 text-[#38bdf8]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] font-medium text-slate-300">
                        {folder.count}
                      </span>
                    </div>

                    <div className="flex items-end justify-between">
                      <span className="font-display text-base font-semibold text-white">
                        {folder.label}
                      </span>
                      <span className="h-1.5 w-8 rounded-full bg-white/30 transition-colors group-hover:bg-[#67e8f9]" />
                    </div>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FolderShowcase
