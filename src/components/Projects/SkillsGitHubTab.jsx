import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { SKILL_GROUPS } from '../../data/skills'
import { SKILL_ICONS } from '../Skills/skillIcons'
import { useLanguage } from '../../hooks/useLanguage'

const GITHUB_USERNAME = 'Nhazz07'
const GITHUB_REPOS_URL = `https://github.com/${GITHUB_USERNAME}?tab=repositories`

const LANGUAGE_COLORS = {
  Java: '#f59e0b',
  JavaScript: '#facc15',
  TypeScript: '#38bdf8',
  HTML: '#fb923c',
  CSS: '#60a5fa',
  PHP: '#818cf8',
  Python: '#38bdf8',
  'C++': '#38bdf8',
  SQL: '#67e8f9',
  Dart: '#22d3ee',
}

const FALLBACK_REPOS = [
  {
    id: 'cambank',
    name: 'CamBank_Backend',
    language: 'Java',
    description: 'Java & Spring Boot banking backend service',
    html_url: 'https://github.com/Nhazz07',
  },
  {
    id: 'ecommerce',
    name: 'ecommerce-fullstack',
    language: 'Java',
    description: 'Full-stack e-commerce web application',
    html_url: 'https://github.com/Nhazz07',
  },
  {
    id: 'reiatsu',
    name: 'Reiatsu-Project',
    language: 'JavaScript',
    description: 'Live anime catalogue using the Jikan API',
    html_url: 'https://github.com/Nhazz07/Reiatsu-Project',
  },
]

const FALLBACK_WEEKS = Array.from({ length: 28 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => ({
    date: '',
    count: 0,
    level:
      (w * 3 + d * 5) % 9 === 0
        ? 4
        : (w + d) % 5 === 0
          ? 3
          : (w * 2 + d) % 4 === 0
            ? 2
            : (w + d) % 3 === 0
              ? 1
              : 0,
  }))
)

// Dark-mode harmonized Midnight -> Cobalt -> Sky -> Icy Cyan ramp
const LEVEL_COLORS = [
  'bg-white/[0.06]',
  'bg-[#1e3a8a]',
  'bg-[#2563eb]',
  'bg-[#38bdf8]',
  'bg-[#67e8f9]',
]

function groupIntoWeeks(days, maxWeeks = 28) {
  const weeks = []
  let current = []
  for (const day of days) {
    current.push(day)
    if (current.length === 7) {
      weeks.push(current)
      current = []
    }
  }
  if (current.length > 0) weeks.push(current)
  return weeks.slice(-maxWeeks)
}

function formatShortDate(iso) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

function SkillsGitHubTab() {
  const { t } = useLanguage()
  const allSkills = SKILL_GROUPS.flatMap((group) => group.skills)
  const repeatedSkills = [...allSkills, ...allSkills]

  const [repos, setRepos] = useState(FALLBACK_REPOS)
  const [weeks, setWeeks] = useState(FALLBACK_WEEKS)
  const [totalContributions, setTotalContributions] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) return
        const ownRepos = data.filter(
          (r) =>
            !r.fork &&
            !r.archived &&
            r.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase()
        )
        const picked = (ownRepos.length >= 3 ? ownRepos : data).slice(0, 4)
        if (picked.length > 0) setRepos(picked)
      })
      .catch(() => {})

    fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.contributions) && data.contributions.length > 0) {
          setWeeks(groupIntoWeeks(data.contributions, 28))
          const total =
            typeof data.total?.lastYear === 'number'
              ? data.total.lastYear
              : data.contributions.reduce((sum, item) => sum + (item.count || 0), 0)
          setTotalContributions(total)
        }
      })
      .catch(() => {})

    return () => controller.abort()
  }, [])

  return (
    <div className="space-y-8">
      {/* 2x2 Categorized Colorful Skills Cards (Dark Glass) */}
      <div className="grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-white/10 bg-[#0d1526]/85 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-colors hover:border-[#38bdf8]/40"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#38bdf8]">
                {t(`skills.categories.${group.key}`)}
              </h3>
              <span className="font-mono text-[11px] text-slate-500">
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
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:-translate-y-0.5 hover:border-[#38bdf8]/45 hover:bg-white/[0.08]"
                  >
                    {Icon && (
                      <Icon
                        size={15}
                        style={
                          tech.color === 'currentColor'
                            ? { color: '#f8fafc' }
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
          </motion.div>
        ))}
      </div>

      {/* Smooth Running Languages & Tools Marquee (Dark Glass, pauses on hover) */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526]/80 py-4 backdrop-blur-sm">
        <div className="animate-marquee flex w-max items-center gap-7">
          {repeatedSkills.map((skill, idx) => {
            const tech = SKILL_ICONS[skill]
            if (!tech) return null
            const Icon = tech.icon
            return (
              <div
                key={`${skill}-${idx}`}
                className="flex shrink-0 items-center gap-2 text-slate-200"
              >
                <Icon
                  size={20}
                  style={
                    tech.color === 'currentColor'
                      ? { color: '#f8fafc' }
                      : { color: tech.color }
                  }
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-medium text-slate-300">
                  {skill}
                </span>
                <span aria-hidden="true" className="ml-4 text-[10px] text-[#38bdf8]/60">
                  ✦
                </span>
              </div>
            )
          })}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-[#0d1526] via-[#0d1526]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-[#0d1526] via-[#0d1526]/85 to-transparent"
        />
      </div>

      {/* Real Live GitHub Contribution Graph + Live Repositories (Dark Glass) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-white/10 bg-[#0d1526]/85 p-6 shadow-[0_14px_38px_rgba(0,0,0,0.4)] backdrop-blur-sm"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FaGithub size={19} className="text-white" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-white">
              {t('repos.title')}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#67e8f9]/30 bg-[#67e8f9]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#67e8f9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#67e8f9] shadow-[0_0_6px_#67e8f9]" />
              {t('repos.active')}
            </span>
          </div>

          <a
            href={GITHUB_REPOS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-[#38bdf8]/50 hover:text-[#67e8f9]"
          >
            <span>
              {t('repos.viewAll')} (@{GITHUB_USERNAME})
            </span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Contribution Graph */}
          <div className="rounded-xl border border-white/10 bg-[#080d17]/80 p-4 lg:col-span-6">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
              <span>
                {totalContributions !== null
                  ? `${totalContributions} ${t('repos.contributions')}`
                  : t('repos.recentGraph')}
              </span>
              <div className="flex items-center gap-1 text-[10px]">
                <span>Less</span>
                {LEVEL_COLORS.map((cls, idx) => (
                  <span key={idx} className={`h-2.5 w-2.5 rounded-[2px] ${cls}`} />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-0.5">
              <div className="flex w-max min-w-full justify-between gap-[3px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day, dIdx) => (
                      <span
                        key={`${wIdx}-${dIdx}`}
                        title={
                          day.date
                            ? `${day.count} contributions on ${day.date}`
                            : undefined
                        }
                        className={`h-[10px] w-[10px] rounded-[2px] transition-transform hover:scale-125 ${
                          LEVEL_COLORS[Math.min(day.level || 0, 4)]
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Recent Repos */}
          <div className="divide-y divide-white/10 lg:col-span-6">
            {repos.map((repo) => {
              const langColor = LANGUAGE_COLORS[repo.language] || '#94a3b8'
              const updatedLabel = formatShortDate(repo.pushed_at || repo.updated_at)

              return (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block py-2.5 transition-colors first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate font-mono text-xs text-slate-500">
                      {GITHUB_USERNAME} /{' '}
                      <strong className="font-semibold text-white transition-colors group-hover:text-[#67e8f9]">
                        {repo.name}
                      </strong>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#67e8f9]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-400">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: langColor }}
                        />
                        {repo.language}
                      </span>
                    )}
                    {repo.language && (repo.description || updatedLabel) && (
                      <span aria-hidden="true" className="text-slate-600">·</span>
                    )}
                    <span className="line-clamp-1">
                      {repo.description ||
                        (updatedLabel
                          ? `${t('repos.updated')} ${updatedLabel}`
                          : t('repos.emptyDesc'))}
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default SkillsGitHubTab
