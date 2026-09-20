import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Send } from 'lucide-react'
import SectionHeading from '../UI/SectionHeading'
import RevealOnScroll from '../UI/RevealOnScroll'
import { SOCIAL_LINKS } from '../../data/social'
import { useLanguage } from '../../context/LanguageContext'

const CONTACT_EMAIL = 'sumpanha1460@gmail.com'

function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const result = await emailjs.send(
        'service_5l989pf',
        'template_bhzoxxn',
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        'Obptut9xSyv23J5lR'
      )

      console.log(result)

      alert(t('contact.success'))

      setForm({
        name: '',
        email: '',
        message: '',
      })
    } catch (error) {
      console.error('EmailJS Error:', error)

      alert(
        `${t('contact.error')}: ${error.text || error.message || t('contact.unknownError')}`
      )
    }
  }

  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-3xl">

        <SectionHeading
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <RevealOnScroll className="glass rounded-2xl p-8">

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >

            <input
              type="text"
              name="name"
              placeholder={t('contact.name')}
              value={form.name}
              onChange={handleChange}
              required
              className="rounded-xl border border-border bg-surface px-4 py-3"
            />

            <input
              type="email"
              name="email"
              placeholder={t('contact.email')}
              value={form.email}
              onChange={handleChange}
              required
              className="rounded-xl border border-border bg-surface px-4 py-3"
            />

            <textarea
              rows="6"
              name="message"
              placeholder={t('contact.message')}
              value={form.message}
              onChange={handleChange}
              required
              className="rounded-xl border border-border bg-surface px-4 py-3 resize-none"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-electric to-violet px-6 py-3 text-white"
            >
              <Send size={18} />
              {t('contact.send')}
            </button>

          </form>

        </RevealOnScroll>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-2"
          >
            <Mail size={16} />
            {CONTACT_EMAIL}
          </a>

          {SOCIAL_LINKS.filter((item) => item.label !== 'Email').map(
            ({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                <Icon size={18} />
              </a>
            )
          )}

        </div>

      </div>
    </section>
  )
}

export default Contact
