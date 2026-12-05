import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaTiktok } from 'react-icons/fa'

export const CONTACT_EMAIL = 'sumpanha1460@gmail.com'

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/Nhazz07', icon: FaGithub, external: true },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sum-panha-8092a1423/',
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@ichimaru046',
    icon: FaTiktok,
    external: true,
  },
  { label: 'Email', href: `mailto:${CONTACT_EMAIL}`, icon: Mail, external: false },
]
