import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { Link } from '@/components/LocalizedLink'
import AboutHero from '@/components/about/AboutHero'
import Timeline from '@/components/about/Timeline'
import Chapter from '@/components/Chapter'
import CtaSection from '@/components/home/CtaSection'
import TrustStrip from '@/components/home/TrustStrip'
import { useLang } from '@/i18n/LanguageContext'

export default function About() {
  const { d: { about }, lang } = useLang()
  const { hash, key } = useLocation()
  useEffect(() => {
    if (hash !== '#story') return
    const frame = requestAnimationFrame(() => document.getElementById('story')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [hash, key])
  const links = ['/ecosystem?stage=vineyard','/ecosystem?stage=winery','/ecosystem?stage=bottling','/ecosystem?stage=distribution','/education']
  return (
    <div className="inside">
      <AboutHero />
      <TrustStrip />
      <Timeline />
      <Chapter className="atlas-width principles">
        {about.mission.cards.map(({ title, text }, i) =>
          <div key={title}>
            <h2><span className="index-no">0{i+1}</span>{title}</h2>
            <p>{text}</p>
          </div>)}
      </Chapter>
      <Chapter className="quote-scene">
        <img src="/team.webp" alt={about.atmosphere.alt} loading="lazy" />
        <blockquote>{about.atmosphere.quote}</blockquote>
      </Chapter>
      <section className="atlas-width connections" aria-label={lang === 'ka' ? 'მიმართულებები' : 'Areas of work'}>
        {about.ring.labels.map((name, i) => <Link key={name} to={links[i]}>{name}</Link>)}
      </section>
      <CtaSection />
    </div>
  )
}
