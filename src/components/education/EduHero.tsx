import { useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { Link } from 'react-router'
import { useLang } from '@/i18n/LanguageContext'
import { institutes } from '@/lib/partners'

export default function EduHero({ selected }: { selected: keyof typeof institutes }) {
  const { d, lang } = useLang()
  const hero = d.education.hero
  const [focus, setFocus] = useState<string | null>(null)
  const course = focus ?? selected
  const courses = [
    { id: 'isg', label: hero.primary, name: institutes.isg.name, x: 29, y: 54 },
    { id: 'ewa', label: hero.secondary, name: institutes.ewa.name, x: 72, y: 53 },
  ]
  const preview = (id: string) => ({
    to: '#' + id,
    'data-selected': course === id,
    onFocus: () => setFocus(id), onBlur: () => setFocus(null),
    onMouseEnter: () => setFocus(id), onMouseLeave: () => setFocus(null),
  })

  return (
    <section className="atlas-width folio learning">
      <h1>{d.nav.education}</h1>
      <div className="folio-art">
        <img src="/academy.webp" width="1351" height="1164" fetchPriority="high"
          alt={lang === 'ka' ? 'ღვინისა და ვისკის სადეგუსტაციო დარბაზები' : 'Wine and whisky tasting rooms'} />
        <svg viewBox="0 0 1351 1164" className="scene-lights" aria-hidden>
          <defs>
            <radialGradient id="academy-lamp">
              <stop stopColor="#fff9bc" />
              <stop offset="1" stopColor="#ffac38" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g key={course} className="tasting-light" fill="url(#academy-lamp)">
            <ellipse cx={course === 'isg' ? 380 : 960} cy="428" rx="196" ry="200" />
            <ellipse cx={course === 'isg' ? 435 : 1020} cy="646" rx="210" ry="67" />
          </g>
        </svg>
        {courses.map(({ id, label, x, y }, index) =>
          <Link key={id} {...preview(id)} className="map-pin" aria-label={label} style={{ left: x + '%', top: y + '%' }}>
            {index + 1}
          </Link>)}
      </div>
      <div className="folio-copy">
        <p>{lang === 'ka'
          ? 'აირჩიე ღვინის ან ვისკის მიმართულება და გაეცანი საერთაშორისო სასერტიფიკატო პროგრამებს თბილისში.'
          : 'Explore international certification in wine and whisky. Choose a subject to see what you can study in Tbilisi.'}</p>
        <div className="course-index">
          {courses.map(({ id, name, label }, index) =>
            <Link key={id} {...preview(id)}>
              <span className="index-no">0{index+1}</span>
              <div><strong>{label}</strong><span>{name}</span></div>
              <ArrowDownRight aria-hidden />
            </Link>)}
        </div>
      </div>
    </section>
  )
}
