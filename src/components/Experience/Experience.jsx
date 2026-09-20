import {
  GraduationCap,
  Code2,
  BriefcaseBusiness,
  CheckCircle2,
} from 'lucide-react'

import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import { EXPERIENCE, AVAILABILITY } from '../../data/experience'
import { useLanguage } from '../../context/LanguageContext'

const EXPERIENCE_ICONS = [
  GraduationCap,
  Code2,
]

function Experience() {
  const { t } = useLanguage()
  const translatedItems = t('experience.items')
  const translatedAvailability = t('experience.availability')
  return (
    <section id="experience" className="px-6 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <SectionHeading
          eyebrow={t('experience.eyebrow')}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        {/* =========================
            EXPERIENCE TIMELINE
        ========================== */}
        <div className="relative mt-12">

          {/* Continuous Straight Line */}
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

            {EXPERIENCE.map((item, i) => {
              const translatedItem = translatedItems[i]
              const Icon = EXPERIENCE_ICONS[i] || Code2
              const isLeft = i % 2 === 0

              return (
                <div
                  key={item.role}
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
                      EXPERIENCE CARD
                  ========================== */}
                  <RevealOnScroll
                    delay={i * 0.1}
                    className={`
                      glass
                      relative
                      overflow-hidden
                      rounded-2xl
                      ml-10
                      p-6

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

                    {/* Subtle Glow */}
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
                        {translatedItem.period}
                      </span>
                    </div>

                    {/* Header */}
                    <div className="relative mt-6 flex items-start gap-4">

                      {/* Icon */}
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
                        <Icon
                          size={23}
                          className={
                            i === 0
                              ? 'text-violet'
                              : 'text-electric'
                          }
                        />
                      </div>

                      {/* Role + Organization */}
                      <div>
                        <h3
                          className="
                            font-display
                            text-lg
                            font-semibold
                            text-mist
                          "
                        >
                          {translatedItem.role}
                        </h3>

                        <p
                          className="
                            mt-1
                            text-sm
                            font-medium
                            text-violet
                          "
                        >
                          {translatedItem.org}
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

        {/* =========================
            AVAILABILITY
        ========================== */}
        <RevealOnScroll
          delay={0.2}
          className="
            glass
            relative
            mt-12
            overflow-hidden
            rounded-2xl
            p-6
            sm:p-8
          "
        >

          {/* Background Glow */}
          <div
            className="
              pointer-events-none
              absolute
              left-1/2
              top-0
              h-32
              w-64
              -translate-x-1/2
              rounded-full
              bg-violet/10
              blur-3xl
            "
          />

          {/* Header */}
          <div
            className="
              relative
              flex
              flex-col
              items-center
              gap-5
              sm:flex-row
              sm:justify-center
            "
          >

            {/* Icon */}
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
              <BriefcaseBusiness
                size={22}
                className="text-violet"
              />
            </div>

            {/* Text */}
            <div className="text-center sm:text-left">
              <h3
                className="
                  font-display
                  text-lg
                  font-semibold
                  text-mist
                "
              >
                {t('experience.openToOpportunities')}
              </h3>

              <p className="mt-1 text-sm text-mist-muted">
                {t('experience.currentlyAvailable')}
              </p>
            </div>

          </div>

          {/* Availability */}
          <div
            className="
              relative
              mt-6
              flex
              flex-wrap
              justify-center
              gap-3
            "
          >
            {AVAILABILITY.map((role, i) => (
              <span
                key={role}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-border-strong
                  bg-surface/30
                  px-4
                  py-2
                  text-sm
                  text-mist
                  transition-all
                  duration-200
                  hover:border-violet/40
                  hover:bg-violet/5
                "
              >
                <CheckCircle2
                  size={14}
                  className="text-teal"
                />

                {translatedAvailability[i]}
              </span>
            ))}
          </div>

        </RevealOnScroll>

      </div>
    </section>
  )
}

export default Experience
