import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Send } from 'lucide-react'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_5l989pf'
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_bhzoxxn'
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Obptut9xSyv23J5lR'

function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const handleChange = (e) => {
    if (status === 'success' || status === 'error') setStatus('idle')
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      const input = document.createElement('input')
      input.value = CONTACT_EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return

    setStatus('submitting')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <section id="contact" className="scroll-mt-20 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="glass relative overflow-hidden rounded-2xl p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet/12 blur-3xl"
          />

          <div className="relative grid gap-8 md:grid-cols-12 md:gap-10">
            {/* Left Direct Contact */}
            <div className="flex flex-col justify-between gap-6 md:col-span-5">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-teal">
                  {t('contact.eyebrow')}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-mist sm:text-3xl">
                  {t('contact.title')}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mist-muted">
                  {t('contact.note')}
                </p>

                <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-border bg-ink-soft/80 py-1.5 pl-4 pr-1.5">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 font-mono text-xs text-mist transition-colors hover:text-violet"
                  >
                    <Mail size={14} aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      copied
                        ? 'bg-accent/20 text-accent'
                        : 'border border-border bg-surface text-mist-muted hover:border-violet/45 hover:text-mist'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check size={11} aria-hidden="true" />
                        {t('contact.copied')}
                      </>
                    ) : (
                      <>
                        <Copy size={11} aria-hidden="true" />
                        {t('contact.copy')}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Brand Social Circles */}
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.filter((item) => item.label !== 'Email').map(
                  ({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      title={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-ink-soft/70 text-mist-muted transition-all hover:-translate-y-0.5 hover:border-violet/50 hover:text-mist"
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </div>

            {/* Right Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 md:col-span-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-[11px] text-mist-muted"
                  >
                    {t('contact.nameLabel')}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder={t('contact.name')}
                    value={form.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="rounded-xl border border-border bg-ink-soft/80 px-3.5 py-2.5 text-sm text-mist placeholder:text-mist-faint transition-colors focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/20 disabled:opacity-60"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[11px] text-mist-muted"
                  >
                    {t('contact.emailLabel')}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder={t('contact.email')}
                    value={form.email}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="rounded-xl border border-border bg-ink-soft/80 px-3.5 py-2.5 text-sm text-mist placeholder:text-mist-faint transition-colors focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/20 disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] text-mist-muted"
                >
                  {t('contact.messageLabel')}
                </label>
                <textarea
                  id="contact-message"
                  rows="4"
                  name="message"
                  placeholder={t('contact.message')}
                  value={form.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="resize-none rounded-xl border border-border bg-ink-soft/80 px-3.5 py-2.5 text-sm text-mist placeholder:text-mist-faint transition-colors focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/20 disabled:opacity-60"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3.5 py-2.5 text-xs text-accent"
                >
                  <CheckCircle2 size={15} className="shrink-0" />
                  <span>{t('contact.success')}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400"
                >
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{t('contact.error')}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-linear-to-r from-electric to-violet px-6 py-2.5 text-sm font-medium text-white shadow-[0_8px_22px_rgba(79,107,255,0.28)] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>{t('contact.sending')}</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>{t('contact.send')}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
