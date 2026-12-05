import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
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
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'

  const handleChange = (e) => {
    if (status === 'success' || status === 'error') setStatus('idle')
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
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
    <section id="contact" className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <RevealOnScroll className="glass rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-mist-muted"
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
                  className="rounded-xl border border-border bg-ink-soft/70 px-4 py-3 text-sm text-mist placeholder:text-mist-faint transition-colors focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/25 disabled:opacity-60"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-mist-muted"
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
                  className="rounded-xl border border-border bg-ink-soft/70 px-4 py-3 text-sm text-mist placeholder:text-mist-faint transition-colors focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/25 disabled:opacity-60"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-mist-muted"
              >
                {t('contact.messageLabel')}
              </label>
              <textarea
                id="contact-message"
                rows="5"
                name="message"
                placeholder={t('contact.message')}
                value={form.message}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                className="resize-none rounded-xl border border-border bg-ink-soft/70 px-4 py-3 text-sm text-mist placeholder:text-mist-faint transition-colors focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/25 disabled:opacity-60"
              />
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="flex items-center gap-2.5 rounded-xl border border-teal/30 bg-teal/10 px-4 py-3 text-sm text-teal"
              >
                <CheckCircle2 size={18} className="shrink-0" />
                <span>{t('contact.success')}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-400"
              >
                <AlertCircle size={18} className="shrink-0" />
                <span>{t('contact.error')}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-r from-electric to-violet px-6 py-3 text-sm font-medium text-white shadow-[0_8px_24px_rgba(79,107,255,0.28)] transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  {t('contact.sending')}
                </>
              ) : (
                <>
                  <Send size={16} />
                  {t('contact.send')}
                </>
              )}
            </button>
          </form>
        </RevealOnScroll>

        {/* Direct Email + Accessible Brand Social Buttons */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="font-mono text-xs text-mist-faint">
            {t('contact.directEmail')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-mist transition-colors hover:border-violet/45 hover:text-violet"
            >
              <Mail size={15} aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>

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
                    className="glass flex h-10 w-10 items-center justify-center rounded-full text-mist-muted transition-all hover:-translate-y-0.5 hover:border-violet/45 hover:text-mist"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
