import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Link } from '@/components/LocalizedLink'
import { useLang } from '@/i18n/LanguageContext'

export default function CtaSection() {
  const { lang } = useLang()
  const section = useRef<HTMLElement>(null)
  const visible = useInView(section, { once: true, amount: .35 })

  return (
    <section ref={section} data-arrived={visible} className="landing-contact atlas-width">
      <h2>{lang === 'ka' ? 'დაგეხმარებით კომპანიის შერჩევაში' : 'We’ll help you choose the right company'}</h2>
      <svg aria-hidden="true" viewBox="0 0 350 80" fill="none">
        <path d="M3 56C92 59 132 4 171 24C201 40 155 68 157 33C160 -3 226 15 230 39C234 65 202 58 215 33C229 7 301 67 347 44"
          stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" pathLength="1" />
        <path fill="currentColor" d="M86 41Q70 16 39 22Q57 46 86 41 M102 35Q91 67 55 67Q74 40 102 35 M287 46Q304 17 332 21Q317 45 287 46" />
      </svg>
      <Link to="/contact" className="atlas-cta">{lang === 'ka' ? 'დაგვიკავშირდი' : 'Get in touch'}</Link>
    </section>
  )
}
