import RevealOnScroll from './RevealOnScroll'

/**
 * Consistent "eyebrow + title + subtitle" header used at the top of every section.
 */
function SectionHeading({ eyebrow, title, subtitle, align = 'center', className = 'mb-14' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center'

  return (
    <RevealOnScroll className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-semibold text-mist sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-sm text-mist-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </RevealOnScroll>
  )
}

export default SectionHeading
