import { Check, Copy, Clock3, MapPin, Mail, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/i18n/LanguageContext'

const localTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tbilisi', hour: '2-digit', minute: '2-digit' })
const numbers = ['+995 510 10 20 90', '+995 577 14 14 87']

export default function ContactHero() {
  const { d: { contact: { direct, hero } }, lang } = useLang()
  const ka = lang === 'ka'
  const [time, setTime] = useState(() => localTime.format(Date.now()))
  const [copied, setCopied] = useState<'ok' | 'manual' | null>(null)
  const email = useRef<HTMLAnchorElement>(null)
  const copyLabel = ka ? 'ელფოსტის მისამართის კოპირება' : 'Copy email address'
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format(Date.now())), 10000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(null), 2700)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyAddress() {
    if (!email.current) return
    try {
      await navigator.clipboard.writeText(email.current.textContent || '')
      setCopied('ok')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(email.current)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
      setCopied('manual')
    }
  }

  return (
    <section className="folio atlas-width reach">
      <h1>{hero.h1}</h1>
      <div className="folio-art">
        <img src="/tbilisi.webp" width="1312" height="1199" alt={ka ? 'ძველი თბილისის ხედი' : 'Old Tbilisi'} fetchPriority="high" />
        <svg className="scene-lights" viewBox="0 0 1312 1199" aria-hidden>
          <defs><radialGradient id="street-light">
            <stop stopColor="#fffcd0" /><stop offset=".25" stopColor="#ffcf5b" stopOpacity=".8" />
            <stop offset="1" stopColor="#ffa620" stopOpacity="0" />
          </radialGradient></defs>
          <g fill="url(#street-light)" className="lanterns">
            {[[423,826],[654,671],[728,751],[803,715],[1077,750],[1115,739]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="61" />)}
          </g>
          <g className="river" fill="none" stroke="#ffe3a9" strokeLinecap="round" strokeWidth="4">
            <path d="M623 1045 l75 -6 m23 1 l40 -4 M824 992 l52 -5" />
            <path d="M795 969 l54 -6 m15 -3 l60 -5 M878 927 l47 -5" />
            <path d="M555 1073 l64 -6 m30 3 l37 -5 M723 1003 l46 -5" />
          </g>
        </svg>
        <div className="tbilisi-time" data-nosnippet=""><MapPin size={21} aria-hidden />{ka ? 'თბილისი' : 'Tbilisi'}<time key={time}>{time}</time></div>
      </div>
      <div className="folio-copy">
        <p>{ka ? 'მოგვწერე ან დაგვირეკე. შენს შეკითხვას შესაბამის გუნდს გადავცემთ.' : 'Email or call us. We’ll connect you with the right team.'}</p>
        <ul className="contact-lines">
          <li>
            <Mail aria-hidden /><a href="mailto:info@oenohub.ge" ref={email}>info@oenohub.ge</a>
            <button className="copy-address" type="button" aria-label={copyLabel} title={copyLabel} onClick={copyAddress}>
              {copied === 'ok' ? <Check /> : <Copy />}
            </button>
            <span className="copy-result" role="status">{copied === 'ok' ? (ka ? 'დაკოპირდა' : 'Copied') :
              copied === 'manual' ? (ka ? 'დააკოპირე მონიშნული მისამართი' : 'Copy the selected address') : ''}</span>
          </li>
          {numbers.map(phone => (
            <li key={phone}>
              <Phone aria-hidden />
              <a href={'tel:' + phone.replaceAll(' ', '')}>{phone}</a>
              <a className="wa" href={'https://wa.me/' + phone.replace(/\D/g, '')} target="_blank" rel="noreferrer"
                aria-label={'WhatsApp ' + phone}>WhatsApp</a>
            </li>
          ))}
          <li className="office-time"><Clock3 aria-hidden /><span>{direct.hoursValue}</span></li>
        </ul>
        <a className="atlas-cta" href="#write">{ka ? 'მოგვწერე' : 'Write to us'}</a>
      </div>
    </section>
  )
}
