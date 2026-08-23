import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../../data/services'
import RevealOnScroll from '../UI/RevealOnScroll'
import SectionHeading from '../UI/SectionHeading'

function Services() {
  return (
    <section id="services" className="relative overflow-hidden px-6 py-28">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet/10 blur-3xl" />

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <SectionHeading
          eyebrow="Services"
          title="What I can help with"
          subtitle="Turning ideas into reliable, scalable, and user-friendly solutions through clean code and modern technologies."
        />

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {SERVICES.map(
            ({ icon: Icon, title, description }, i) => (
              <RevealOnScroll
                key={title}
                delay={(i % 3) * 0.08}
                className="
                  group relative overflow-hidden rounded-2xl
                  border border-border
                  bg-surface/40
                  p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-violet/40
                  hover:shadow-[0_0_35px_rgba(139,92,246,0.12)]
                "
              >

                {/* Card glow */}
                <div
                  className="
                    pointer-events-none absolute
                    -right-16 -top-16
                    h-32 w-32
                    rounded-full
                    bg-violet/10
                    blur-3xl
                    transition-opacity duration-300
                    group-hover:opacity-100
                  "
                />

                {/* Number */}
                <span className="
                  absolute right-5 top-5
                  font-mono text-xs
                  text-mist-muted/50
                ">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Icon */}
                <div className="
                  relative mb-6
                  flex h-12 w-12
                  items-center justify-center
                  rounded-xl
                  bg-gradient-to-br
                  from-electric to-violet
                  shadow-lg
                  shadow-violet/20
                  transition-transform duration-300
                  group-hover:scale-105
                ">
                  <Icon size={19} className="text-mist" />
                </div>

                {/* Content */}
                <div className="relative">

                  <h3 className="
                    font-display
                    text-lg
                    font-semibold
                    text-mist
                  ">
                    {title}
                  </h3>

                  <p className="
                    mt-2
                    text-sm
                    leading-relaxed
                    text-mist-muted
                  ">
                    {description}
                  </p>

                  {/* Related projects */}
                <a
  href="#projects"
  className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-violet transition-colors hover:text-electric"
>
  See related projects
  <ArrowRight
    size={15}
    className="transition-transform group-hover:translate-x-1"
  />
</a>

                </div>

                {/* Bottom accent */}
                <div className="
                  absolute bottom-0 left-0
                  h-px w-0
                  bg-gradient-to-r
                  from-electric
                  via-violet
                  to-transparent
                  transition-all duration-500
                  group-hover:w-full
                " />

              </RevealOnScroll>
            )
          )}

        </div>

        {/* Bottom statement */}
        <RevealOnScroll
          delay={0.2}
          className="
            relative mt-10 overflow-hidden
            rounded-2xl
            border border-border
            bg-surface/40
            p-8
            text-center
          "
        >

          {/* Glow */}
          <div className="
            pointer-events-none absolute
            left-1/2 top-0
            h-32 w-64
            -translate-x-1/2
            rounded-full
            bg-violet/10
            blur-3xl
          " />

          <div className="relative">

            <p className="
              font-mono text-xs
              uppercase tracking-[0.2em]
              text-teal
            ">
              Always learning
            </p>

            <h3 className="
              mt-3
              font-display
              text-xl
              font-semibold
              text-mist
              sm:text-2xl
            ">
              Building today, improving tomorrow.
            </h3>

            <p className="
              mx-auto mt-3
              max-w-2xl
              text-sm
              leading-relaxed
              text-mist-muted
            ">
              My goal isn't just to write code.
              It's to understand how systems work,
              build them properly, and keep getting better.
            </p>

          </div>

        </RevealOnScroll>

      </div>
    </section>
  )
}

export default Services
