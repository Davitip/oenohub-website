import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import BrandFilm from '@/components/home/BrandFilm'
import { useLang } from '@/i18n/LanguageContext'

export default function AboutHero() {
  const { d, lang } = useLang()
  const [dusk, setDusk] = useState(false)
  const ka = lang === 'ka'
  const toggle = ka ? 'საღამოს განათება' : 'Evening light'
  return (
    <section className="homestead" data-dusk={dusk}>
      <div className="folio atlas-width">
        <h1>{d.nav.about}</h1>
        <div className="folio-art">
          <img width="1351" height="1164" src="/heritage.webp" fetchPriority="high"
            alt={ka ? 'ვენახი, მარანი და ქვევრები ქართული სახლის ეზოში' : 'A Georgian wine estate with a vineyard, cellar and clay qvevri'} />
          <svg className="scene-lights" viewBox="0 0 1351 1164" aria-hidden>
            <defs>
              <radialGradient id="glow">
                <stop stopColor="#fff3ae" stopOpacity=".96" />
                <stop offset=".27" stopColor="#ffad36" stopOpacity=".71" />
                <stop offset="1" stopColor="#ff9d25" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g className="evening-windows" fill="url(#glow)">
              {[[505,622,125],[755,692,85],[905,718,82],[877,496,90],[816,506,105],[1009,504,102],[653,85,92]].map(([x,y,r]) =>
                <circle key={x} cx={x} cy={y} r={r} />)}
            </g>
            <g fill="#ffe1a1" className="evening-sky">
              {[[126,197],[308,91],[1010,116],[1154,165],[899,38],[351,188],[189,100],[1050,47]].map(([x,y]) =>
                <path key={x} transform={'translate(' + x + ',' + y + ')'} d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10" />)}
            </g>
          </svg>
          <button type="button" className="evening-toggle" aria-label={toggle} aria-pressed={dusk}
            title={toggle} onClick={() => setDusk(!dusk)}>
            {dusk ? <Sun aria-hidden /> : <Moon aria-hidden />}
          </button>
        </div>
        <div className="folio-copy">
          <p>{ka
            ? 'OenoHub.ge აერთიანებს 11 კომპანიას. მევენახეებსა და მეღვინეებს ვეხმარებით ვენახის მოვლაში, ღვინის წარმოებაში, ჩამოსხმასა და დისტრიბუციაში.'
            : 'OenoHub.ge brings together 11 companies to help growers and winemakers care for their vineyards, produce wine, bottle it and reach their customers.'}</p>
          <div className="house-actions">
            <BrandFilm />
            <Link className="text-action" to="#story">{ka ? 'ჩვენი ისტორია' : 'Our story'}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
