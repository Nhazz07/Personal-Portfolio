import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '../../hooks/useLanguage'

const GITHUB_USERNAME = 'Nhazz07'
const GITHUB_REPOS_URL = `https://github.com/${GITHUB_USERNAME}?tab=repositories`

const LANGUAGE_COLORS = {
  Java: '#b07219',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  PHP: '#4f5d95',
  Python: '#3572a5',
  'C++': '#f34b7d',
  SQL: '#3b82f6',
  Shell: '#89e051',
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

// Compact 28-week x 7-day fallback grid if external contribution API is unreachable
const FALLBACK_WEEKS = Array.from({ length: 28 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => ({
    date: '',
    count: 0,
    level: ((w * 3 + d * 5) % 9 === 0 ? 4 : (w + d) % 5 === 0 ? 3 : (w * 2 + d) % 4 === 0 ? 2 : (w + d) % 3 === 0 ? 1 : 0),
  }))
)

const LEVEL_COLORS = [
  'bg-border',
  'bg-electric/35',
  'bg-electric/70',
  'bg-violet/80',
  'bg-accent',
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

function ExperienceRepos({ onSelectProjectCategory }) {
  const { t } = useLanguage()
  const experienceRows = t('experience.rows')
  const availability = t('experience.availability')
  const [repos, setRepos] = useState(FALLBACK_REPOS)
  const [weeks, setWeeks] = useState(FALLBACK_WEEKS)
  const [totalContributions, setTotalContributions] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    // Fetch real latest repositories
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
      .catch(() => {
        // Keep clean fallback when offline or rate-limited
      })

    // Fetch real GitHub contribution calendar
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
      .catch(() => {
        // Keep compact fallback matrix when offline or blocked
      })

    return () => controller.abort()
  }, [])

  return (
    <section className="px-6 py-14 sm:py-16">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {/* Left Glass Card: Compact CV-Style Experience & Education */}
        <div
          id="experience"
          className="glass flex scroll-mt-24 flex-col justify-between rounded-2xl p-6"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <h2 className="shrink-0 font-mono text-xs font-medium uppercase tracking-[0.18em] text-teal">
                {t('experience.eyebrow')}
              </h2>
              <div className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>

            <div className="relative space-y-5 pl-5 before:absolute before:bottom-1 before:left-[5px] before:top-1.5 before:w-px before:bg-border-strong">
              {experienceRows.map((row, idx) => (
                <div key={`${row.period}-${row.title}`} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-5 top-1.5 h-2.5 w-2.5 rounded-full border-2 bg-ink ${
                      idx === 0 ? 'border-accent' : 'border-violet'
                    }`}
                  />
                  {row.projectCategory ? (
                    <a
                      href="#work"
                      onClick={() => onSelectProjectCategory?.(row.projectCategory)}
                      className="group block rounded-lg p-1.5 -m-1.5 transition-colors hover:bg-ink-soft/60"
                    >
                      <span className="font-mono text-[11px] text-mist-faint">
                        {row.period}
                      </span>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-mist transition-colors group-hover:text-violet">
                          {row.title}
                        </h3>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-teal opacity-80 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
                          <span>{t('experience.viewProjects')}</span>
                          <ArrowRight size={11} aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-mist-muted">
                        {row.subtitle}
                      </p>
                    </a>
                  ) : (
                    <div>
                      <span className="font-mono text-[11px] text-mist-faint">
                        {row.period}
                      </span>
                      <h3 className="mt-0.5 font-display text-sm font-semibold text-mist">
                        {row.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-mist-muted">
                        {row.subtitle}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Compact Availability Strip */}
          <div className="mt-6 border-t border-border pt-4">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mist-faint">
              {t('experience.openFor')}
            </p>
            <div className="flex flex-wrap gap-2">
              {availability.map((role) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-ink-soft/70 px-3 py-1 text-xs text-mist"
                >
                  <CheckCircle2 size={12} className="text-accent" aria-hidden="true" />
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Glass Card: Compact Real GitHub Contribution Graph + Live Repos */}
        <div
          id="repos"
          className="glass flex scroll-mt-24 flex-col justify-between rounded-2xl p-6"
        >
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FaGithub size={17} className="text-mist" aria-hidden="true" />
                <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-teal">
                  {t('repos.eyebrow')}
                </h2>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {t('repos.active')}
              </span>
            </div>

            {/* Compact GitHub Contribution Graph (20 weeks x 7 days) */}
            <div className="mb-4 rounded-xl border border-border bg-ink-soft/70 p-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-mist-faint">
                <span>
                  {totalContributions !== null
                    ? `${totalContributions} ${t('repos.contributions')}`
                    : t('repos.recentGraph')}
                </span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  {LEVEL_COLORS.map((cls, idx) => (
                    <span
                      key={idx}
                      className={`h-2 w-2 rounded-[2px] ${cls}`}
                    />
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
                          className={`h-[10px] w-[10px] rounded-[2px] ${
                            LEVEL_COLORS[Math.min(day.level || 0, 4)]
                          }`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Real Live Repositories */}
            <div className="divide-y divide-border">
              {repos.map((repo) => {
                const langColor =
                  LANGUAGE_COLORS[repo.language] || 'var(--color-mist-faint)'
                const updatedLabel = formatShortDate(repo.pushed_at || repo.updated_at)

                return (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group block py-3 transition-colors first:pt-1 last:pb-1"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-mono text-xs text-mist-faint transition-colors group-hover:text-mist">
                        {GITHUB_USERNAME} /{' '}
                        <strong className="font-semibold text-mist group-hover:text-violet">
                          {repo.name}
                        </strong>
                      </span>

                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-mist-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mist"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-mist-muted">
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
                        <span aria-hidden="true" className="text-mist-faint">·</span>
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

          <div className="mt-5 border-t border-border pt-4">
            <a
              href={GITHUB_REPOS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-ink-soft/70 px-4 py-2 text-xs font-medium text-mist transition-colors hover:border-violet/50"
            >
              <FaGithub size={14} aria-hidden="true" />
              <span>
                {t('repos.viewAll')} (@{GITHUB_USERNAME})
              </span>
              <ArrowUpRight size={13} className="text-mist-faint" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceRepos
