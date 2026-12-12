import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/components/LocalizedLink'
import BrandFilm from '@/components/home/BrandFilm'
import { useLang } from '@/i18n/LanguageContext'
import { makers, institutes } from '@/lib/partners'
import { stageLabels } from '@/lib/stages'

export default function PartnerBrands() {
  const { lang } = useLang()
  const copy = stageLabels[lang]
  const row = useRef<HTMLDivElement>(null)
  const academy = useRef<HTMLDivElement>(null)
  const showMakers = useInView(row, { once: true, amount: .12 })
  const showAcademy = useInView(academy, { once: true, amount: .12 })
  return (
    <section id="partners" className="atlas-partners" aria-labelledby="partner-title">
      <div className="atlas-width">
        <h2 id="partner-title">{copy.partners}</h2>
        <p className="partner-intro">{lang === 'ka'
          ? <>OenoHub.ge-ის <Link to="/ecosystem">11 კომპანია</Link> ქართველ მევენახეებსა და მეღვინეებს ვენახის მოვლიდან ღვინის დისტრიბუციამდე ეხმარება. საერთაშორისო პარტნიორებთან ერთად გთავაზობთ ფილტრაციის სისტემებს, ბოთლებს, საცობებსა და <Link to="/education">სომელიესა და ვისკის კურსებს</Link>.</>
          : <>OenoHub.ge brings together <Link to="/ecosystem">11 companies</Link> serving Georgian growers and winemakers from vineyard care to wine distribution. Our international partners supply filtration systems, bottles and corks, and offer <Link to="/education">sommelier and whisky courses in Tbilisi</Link>.</>}
        </p>
        <h3>{copy.product}</h3>
        <div className="maker-row" ref={row} data-arrived={showMakers}>
          {(Object.keys(makers) as (keyof typeof makers)[]).map(id => {
            const brand = makers[id]
            return (
              <a key={id} href={brand.href} target="_blank" rel="noreferrer">
                <ArrowUpRight className="maker-arrow" aria-hidden />
                <img src={brand.logo} alt={brand.name} loading="lazy" />
                <strong>{copy.services[id]}</strong>
                <span>{brand.country[lang]}</span>
              </a>
            )
          })}
        </div>
      </div>
      <div id="academies" className="academy-band" ref={academy} data-arrived={showAcademy}>
        <div className="atlas-film">
          <img src="/cellar.webp" loading="lazy" alt="" />
          <BrandFilm />
        </div>
        <div className="academy-body">
          <h3>{copy.education}</h3>
          <div>
            <Link to="/education#isg">
              <img src={institutes.isg.logo} alt="" loading="lazy" />
              <strong>{institutes.isg.name}</strong>
              <ArrowUpRight aria-hidden />
            </Link>
            <Link to="/education#ewa">
              <img src={institutes.ewa.logo} alt={institutes.ewa.name} loading="lazy" />
              <ArrowUpRight aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
