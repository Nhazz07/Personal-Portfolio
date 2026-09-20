import { GraduationCap } from 'lucide-react'
import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import { EDUCATION } from '../../data/education'
import { useLanguage } from '../../context/LanguageContext'

function Education() {
  const { t } = useLanguage()
  const translatedItems = t('education.items')
  return (
    <section id="education" className="px-6 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <SectionHeading
          eyebrow={t('education.eyebrow')}
          title={t('education.title')}
          subtitle={t('education.subtitle')}
        />

        {/* Education Timeline */}
        <div className="relative mt-12">

          {/* =========================
              CONTINUOUS STRAIGHT LINE
          ========================== */}
          <div
            className="
              pointer-events-none
              absolute
              left-5
              top-0
              bottom-0
              z-0
              w-[2px]
              bg-violet

              lg:left-1/2
              lg:-translate-x-1/2
            "
          />

          <div className="relative z-10 space-y-10 lg:space-y-16">

            {EDUCATION.map((item, i) => {
              const translatedItem = translatedItems[i]
              const isLeft = i % 2 === 0

              return (
                <div
                  key={item.degree}
                  className="
                    relative
                    lg:grid
                    lg:grid-cols-2
                    lg:gap-16
                  "
                >

                  {/* =========================
                      TIMELINE NODE
                  ========================== */}
                  <div
                    className="
                      absolute
                      left-5
                      top-10
                      z-20
                      flex
                      h-5
                      w-5
                      -translate-x-1/2
                      items-center
                      justify-center
                      rounded-full
                      border-2
                      border-violet
                      bg-ink
                      shadow-[0_0_15px_rgba(139,92,246,0.5)]

                      lg:left-1/2
                    "
                  >
                    <div className="h-2 w-2 rounded-full bg-violet" />
                  </div>

                  {/* =========================
                      EDUCATION CARD
                  ========================== */}
                  <RevealOnScroll
                    delay={i * 0.1}
                    className={`
                      glass
                      group
                      relative
                      overflow-hidden
                      rounded-2xl
                      ml-10
                      p-6
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-violet/30

                      sm:p-7

                      lg:ml-0
                      lg:p-8

                      ${
                        isLeft
                          ? 'lg:col-start-1'
                          : 'lg:col-start-2'
                      }
                    `}
                  >

                    {/* Decorative Glow */}
                    <div
                      className={`
                        pointer-events-none
                        absolute
                        -top-20
                        h-40
                        w-40
                        rounded-full
                        bg-violet/10
                        blur-3xl

                        ${
                          isLeft
                            ? '-left-20'
                            : '-right-20'
                        }
                      `}
                    />

                    {/* Period */}
                    <div className="relative">
                      <span
                        className="
                          inline-flex
                          rounded-lg
                          border
                          border-teal/20
                          bg-teal/5
                          px-3
                          py-1
                          font-mono
                          text-xs
                          font-medium
                          text-teal
                        "
                      >
                        {item.period}
                      </span>
                    </div>

                    {/* Header */}
                    <div className="relative mt-6 flex items-start gap-4">

                      {/* Graduation Icon */}
                      <div
                        className="
                          flex
                          h-12
                          w-12
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          border
                          border-violet/30
                          bg-gradient-to-br
                          from-electric/10
                          to-violet/10
                        "
                      >
                        <GraduationCap
                          size={23}
                          className="text-violet"
                        />
                      </div>

                      {/* Degree + Institution */}
                      <div>
                        <h3
                          className="
                            font-display
                            text-lg
                            font-semibold
                            text-mist
                          "
                        >
                          {translatedItem.degree}
                        </h3>

                        <p
                          className="
                            mt-1
                            text-sm
                            font-medium
                            text-violet
                          "
                        >
                          {item.institution}
                        </p>
                      </div>

                    </div>

                    {/* Divider */}
                    <div
                      className="
                        relative
                        my-5
                        h-px
                        bg-gradient-to-r
                        from-border
                        via-violet/20
                        to-transparent
                      "
                    />

                    {/* Description */}
                    <p
                      className="
                        relative
                        text-sm
                        leading-7
                        text-mist-muted
                        sm:text-base
                      "
                    >
                      {translatedItem.description}
                    </p>

                  </RevealOnScroll>

                </div>
              )
            })}

          </div>
        </div>

      </div>
    </section>
  )
}

export default Education
