import {
  GraduationCap,
  Sparkles,
  Target,
  Rocket,
  ArrowRight,
  Code2,
} from 'lucide-react'

import {
  FaJava,
  FaReact,
} from 'react-icons/fa'

import {
  SiSpringboot,
  SiCplusplus,
} from 'react-icons/si'

import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'

const CARDS = [
  {
    icon: GraduationCap,
    title: 'University',
    text: 'Software Engineering student at Limkokwing University, Cambodia (2024–2028).',
  },
  {
    icon: Target,
    title: 'Current Goal',
    text: 'Landing a backend-focused internship in the banking industry, working with Java & Spring Boot.',
  },
  {
    icon: Sparkles,
    title: 'Learning Journey',
    text: 'Started with Java and C++ fundamentals, moved into web development with React, and am now deepening my backend skills.',
  },
  {
    icon: Rocket,
    title: 'Future Learning Journey',
    text: 'Deepening my backend skills with Java and Spring Boot while continuing to grow in React, system design, databases, and cloud technologies — with the goal of becoming a strong full-stack and backend engineer.',
  },
]

const TECHNOLOGIES = [
  {
    name: 'Java',
    icon: FaJava,
    color: '#ED8B00',
  },
  {
    name: 'Spring Boot',
    icon: SiSpringboot,
    color: '#6DB33F',
  },
  {
    name: 'React',
    icon: FaReact,
    color: '#61DAFB',
  },
  {
    name: 'C++',
    icon: SiCplusplus,
    color: '#00599C',
  },
]

function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">

        <SectionHeading
          eyebrow="About Me"
          title="A bit about my journey"
          subtitle="Backend-focused, frontend-capable, and endlessly curious."
        />

        <div className="grid gap-6 md:grid-cols-2">

          {/* Main About Card */}
          <RevealOnScroll className="glass relative overflow-hidden rounded-2xl p-8">

            {/* Subtle code background */}
            <div className="pointer-events-none absolute right-6 top-6 hidden select-none font-mono text-xs leading-6 text-violet/60 sm:block">
              <div>&lt;developer&gt;</div>
              <div className="pl-4">build();</div>
              <div className="pl-4">learn();</div>
              <div className="pl-4">repeat();</div>
              <div>&lt;/developer&gt;</div>
            </div>

            {/* Developer Header */}
            <div className="relative mb-7">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-violet shadow-lg shadow-violet/20">
                  <Code2 size={22} className="text-mist" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-mist">
                    Sum Panha
                  </h3>

                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">
                    Software Engineering <br />Student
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
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/60 transition-transform duration-200 hover:-translate-y-1"
                    >
                      <Icon
                        size={20}
                        style={{ color: tech.color }}
                      />
                    </div>
                  )
                })}

              </div>

            </div>

            {/* Divider */}
            <div className="mb-7 h-px bg-gradient-to-r from-electric/40 via-violet/30 to-transparent" />

            {/* About Text */}
            <div className="relative">

              <p className="text-sm leading-relaxed text-mist-muted sm:text-base">
                I'm a software engineering student who got into programming
                through Java fundamentals and C++, and have been building
                things ever since — from console applications to full React
                frontends. These days, my focus is shifting toward backend
                development with Java and Spring Boot, with an eye on breaking
                into the banking industry as a backend engineer.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-mist-muted sm:text-base">
                Outside of coursework, I run Anteiku Shop, an anime merchandise
                business, which has taught me as much about execution and
                customer trust as any classroom project has about code.
              </p>

              <a
              href="#experience"
                className="group mt-7 flex items-center gap-2 font-medium text-violet transition-colors hover:text-electric"
              >
                View my journey

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

            </div>

          </RevealOnScroll>

          {/* Journey Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            {CARDS.map(({ icon: Icon, title, text }, i) => (
              <RevealOnScroll
                key={title}
                delay={i * 0.08}
                className="glass rounded-2xl p-6"
              >

                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-violet">
                  <Icon
                    size={18}
                    className="text-mist"
                  />
                </div>

                <h3 className="mb-1 font-display text-base font-semibold text-mist">
                  {title}
                </h3>

                <p className="text-sm leading-relaxed text-mist-muted">
                  {text}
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
