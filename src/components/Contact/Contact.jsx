import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageSquarePlus,
  Send,
  Sparkles,
} from 'lucide-react'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_5l989pf'
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_bhzoxxn'
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Obptut9xSyv23J5lR'

const GUESTBOOK_STORAGE_KEY = 'portfolio_guestbook_v1'

const AVATAR_THEMES = [
  { id: 'cobalt', bg: 'bg-cobalt', ring: 'ring-[#3b82f6]/30', swatch: '#2563eb' },
  { id: 'sky', bg: 'bg-[#0284c7]', ring: 'ring-[#38bdf8]/30', swatch: '#0284c7' },
  { id: 'cyan', bg: 'bg-[#0891b2]', ring: 'ring-[#67e8f9]/30', swatch: '#0891b2' },
  { id: 'navy', bg: 'bg-[#1e40af]', ring: 'ring-blue-500/30', swatch: '#1e40af' },
  { id: 'slate', bg: 'bg-slate-700', ring: 'ring-slate-400/25', swatch: '#334155' },
]

const SOCIAL_META = {
  GitHub: {
    handle: '@Nhazz07',
    badgeClass: 'bg-white/10 text-white border border-white/10',
  },
  LinkedIn: {
    handle: 'Sum Panha',
    badgeClass: 'bg-[#0a66c2] text-white',
  },
  TikTok: {
    handle: '@ichimaru046',
    badgeClass: 'bg-white/10 text-white border border-white/10',
  },
  Email: {
    handle: CONTACT_EMAIL,
    badgeClass: 'bg-linear-to-br from-cobalt to-[#0284c7] text-white',
  },
}

const DEFAULT_COMMENTS = [
  {
    id: 'seed-author-welcome',
    name: 'Sum Panha',
    message:
      'Welcome to my portfolio! Feel free to browse my Java/Spring Boot & full-stack builds above, or leave a quick hello below.',
    theme: 'cobalt',
    isAuthor: true,
    createdAt: 'Pinned',
  },
]

function loadStoredComments() {
  try {
    const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY)
    if (!raw) return DEFAULT_COMMENTS
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_COMMENTS
    return parsed
  } catch {
    return DEFAULT_COMMENTS
  }
}

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

function Contact() {
  const { t } = useLanguage()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  const [comments, setComments] = useState(() => loadStoredComments())
  const [commentForm, setCommentForm] = useState({
    name: '',
    message: '',
    theme: 'cobalt',
  })

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(comments))
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [comments])

  const handleChange = (e) => {
    if (status === 'success' || status === 'error') setStatus('idle')
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const scheduleCopiedReset = () => {
    setCopied(true)
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const handleCopyEmail = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      scheduleCopiedReset()
    } catch {
      const input = document.createElement('input')
      input.value = CONTACT_EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      scheduleCopiedReset()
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

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    const cleanName = commentForm.name.trim()
    const cleanMessage = commentForm.message.trim()
    if (!cleanName || !cleanMessage) return

    const newEntry = {
      id: `comment-${Date.now()}`,
      name: cleanName.slice(0, 40),
      message: cleanMessage.slice(0, 360),
      theme: commentForm.theme,
      isAuthor: false,
      createdAt: new Date().toISOString(),
    }

    setComments((prev) => [newEntry, ...prev])
    setCommentForm((prev) => ({ ...prev, name: '', message: '' }))
  }

  const formatTimestamp = (value) => {
    if (!value) return t('contact.justNow')
    if (value === 'Pinned') return 'Pinned'
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return value
    const diffMs = Date.now() - date.getTime()
    if (diffMs < 60_000) return t('contact.justNow')
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  const isSubmitting = status === 'submitting'

  return (
    <section id="contact" className="relative scroll-mt-4 px-6 pb-20 pt-20 sm:pb-24 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#38bdf8]">
            {t('contact.eyebrow')}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t('contact.title')}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-400 sm:text-base">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        {/* 2-Column Dark Glass Grid */}
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Contact Form + Find Me Social Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-6"
          >
            {/* Send a Message Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0d1526]/85 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.4)] backdrop-blur-sm sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#38bdf8]/25 bg-[#2563eb]/15 text-[#38bdf8]">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {t('contact.formTitle')}
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold text-slate-300"
                    >
                      {t('contact.nameLabel')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder={t('contact.namePlaceholder')}
                      value={form.name}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="rounded-xl border border-white/12 bg-[#080d17]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38bdf8] focus:bg-[#080d17] focus:outline-none focus:ring-3 focus:ring-[#38bdf8]/20 disabled:opacity-60"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold text-slate-300"
                    >
                      {t('contact.emailLabel')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder={t('contact.emailPlaceholder')}
                      value={form.email}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="rounded-xl border border-white/12 bg-[#080d17]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38bdf8] focus:bg-[#080d17] focus:outline-none focus:ring-3 focus:ring-[#38bdf8]/20 disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-slate-300"
                  >
                    {t('contact.messageLabel')}
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    name="message"
                    placeholder={t('contact.messagePlaceholder')}
                    value={form.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className="resize-none rounded-xl border border-white/12 bg-[#080d17]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38bdf8] focus:bg-[#080d17] focus:outline-none focus:ring-3 focus:ring-[#38bdf8]/20 disabled:opacity-60"
                  />
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-[#67e8f9]/30 bg-[#67e8f9]/10 px-3.5 py-2.5 text-xs font-medium text-[#67e8f9]"
                  >
                    <CheckCircle2 size={15} className="shrink-0" />
                    <span>{t('contact.success')}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
                  >
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{t('contact.error')}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-cobalt to-[#0284c7] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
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

            {/* Find Me Social Cards */}
            <div className="rounded-2xl border border-white/10 bg-[#0d1526]/85 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.4)] backdrop-blur-sm sm:p-7">
              <h3 className="mb-4 font-display text-lg font-bold text-white">
                {t('contact.findMe')}
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => {
                  const meta = SOCIAL_META[label] || {
                    handle: label,
                    badgeClass: 'bg-white/10 text-white',
                  }
                  const isEmail = label === 'Email'

                  return (
                    <div
                      key={label}
                      className="group relative flex items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#080d17]/75 p-3 transition-all hover:-translate-y-0.5 hover:border-[#38bdf8]/45 hover:bg-[#0f192d]"
                    >
                      <a
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noreferrer' : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${meta.badgeClass}`}
                        >
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white">{label}</p>
                          <p className="truncate font-mono text-[11px] text-slate-400">
                            {meta.handle}
                          </p>
                        </div>
                      </a>

                      {isEmail ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                            copied
                              ? 'border-[#67e8f9]/45 bg-[#67e8f9]/15 text-[#67e8f9]'
                              : 'border-white/15 bg-white/5 text-slate-300 hover:border-[#38bdf8]/60 hover:text-white'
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
                      ) : (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={label}
                          className="shrink-0 text-slate-500 transition-colors group-hover:text-[#67e8f9]"
                        >
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive Guestbook Comments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-2xl border border-white/10 bg-[#0d1526]/85 p-6 shadow-[0_14px_40px_rgba(0,0,0,0.4)] backdrop-blur-sm sm:p-7 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#38bdf8]/25 bg-[#2563eb]/15 text-[#38bdf8]">
                  <MessageSquarePlus size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {t('contact.guestbookTitle')}
                </h3>
              </div>

              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] font-semibold text-slate-300">
                {t('contact.guestbookList')} ({comments.length})
              </span>
            </div>

            {/* Guestbook Composer */}
            <form
              onSubmit={handleCommentSubmit}
              className="rounded-xl border border-white/10 bg-[#080d17]/75 p-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="guestbook-name"
                    className="text-xs font-semibold text-slate-300"
                  >
                    {t('contact.commentName')}
                  </label>
                  <input
                    id="guestbook-name"
                    type="text"
                    maxLength={40}
                    required
                    placeholder={t('contact.commentNamePlaceholder')}
                    value={commentForm.name}
                    onChange={(e) =>
                      setCommentForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="rounded-lg border border-white/12 bg-[#0d1526] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none focus:ring-3 focus:ring-[#38bdf8]/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="guestbook-body"
                    className="text-xs font-semibold text-slate-300"
                  >
                    {t('contact.commentBody')}
                  </label>
                  <textarea
                    id="guestbook-body"
                    rows="3"
                    maxLength={360}
                    required
                    placeholder={t('contact.commentPlaceholder')}
                    value={commentForm.message}
                    onChange={(e) =>
                      setCommentForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="resize-none rounded-lg border border-white/12 bg-[#0d1526] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none focus:ring-3 focus:ring-[#38bdf8]/20"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  {/* Avatar Accent Picker */}
                  <div className="flex items-center gap-1.5" role="group" aria-label="Avatar color">
                    {AVATAR_THEMES.map((item) => {
                      const active = commentForm.theme === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setCommentForm((prev) => ({ ...prev, theme: item.id }))
                          }
                          aria-label={`Select ${item.id} avatar color`}
                          aria-pressed={active}
                          className={`h-5 w-5 cursor-pointer rounded-full transition-transform ${
                            active
                              ? 'scale-110 ring-2 ring-[#67e8f9] ring-offset-2 ring-offset-[#080d17]'
                              : 'opacity-75 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: item.swatch }}
                        />
                      )
                    })}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-linear-to-r from-cobalt to-[#0284c7] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.38)] transition-all hover:brightness-110"
                  >
                    <Sparkles size={13} aria-hidden="true" />
                    <span>{t('contact.postComment')}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Scrollable Comments List with smooth new-comment pop-in */}
            <div className="mt-5 flex max-h-[385px] flex-col gap-3 overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {comments.map((entry) => {
                  const avatarStyle =
                    AVATAR_THEMES.find((item) => item.id === entry.theme) || AVATAR_THEMES[0]

                  return (
                    <motion.article
                      key={entry.id}
                      initial={{ opacity: 0, y: -10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#080d17]/75 p-3.5 transition-colors hover:border-[#38bdf8]/30"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold text-white ring-4 ${avatarStyle.bg} ${avatarStyle.ring}`}
                      >
                        {getInitials(entry.name)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-white">
                              {entry.name}
                            </span>
                            {entry.isAuthor && (
                              <span className="rounded-full border border-[#38bdf8]/35 bg-[#2563eb]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#67e8f9]">
                                Author
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[10px] text-slate-500">
                            {formatTimestamp(entry.createdAt)}
                          </span>
                        </div>

                        <p className="mt-1 break-words text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                          {entry.message}
                        </p>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
