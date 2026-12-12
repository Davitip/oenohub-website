import { Check } from 'lucide-react'
import { Link as Anchor } from 'react-router'
import { Link } from '@/components/LocalizedLink'
import Details from '@/components/Details'
import { useLang } from '@/i18n/LanguageContext'
import { institutes } from '@/lib/partners'

export default function InstituteSection({ id }: { id: keyof typeof institutes }) {
  const { lang } = useLang()
  return (
    <section id={id} tabIndex={-1} className="course-detail" aria-labelledby="current-course">
      <div className="atlas-width">
        <div className="course-menu">
          <Anchor to="#isg" aria-current={id === 'isg' ? 'true' : undefined}>{lang === 'ka' ? 'სომელიე' : 'Sommelier'}</Anchor>
          <Anchor to="#ewa" aria-current={id === 'ewa' ? 'true' : undefined}>{lang === 'ka' ? 'ვისკი' : 'Whisky'}</Anchor>
        </div>
        {(['isg','ewa'] as const).map(key =>
          <div key={key} id={id === key ? undefined : key} hidden={id !== key}>
            <Program id={key} active={id === key} />
          </div>
        )}
      </div>
    </section>
  )
}

function Program({ id, active }: { id: keyof typeof institutes; active: boolean }) {
  const { d: { education }, lang } = useLang()
  const school = institutes[id]
  const course = education[id]
  const items = [
    ...course.programs.map(p => ({ title: p.title, body: p.desc })),
    { title: lang === 'ka' ? 'პრაქტიკა და სერტიფიკატი' : 'Practice and certification',
      body: <ul>{course.checklist.map(line => <li key={line}><Check aria-hidden size={18} />{line}</li>)}</ul> },
  ]
  return (
    <div className="course-detail-grid">
      <div className="school-photo">
        <img src={id === 'isg' ? '/edu-sommelier.png' : '/edu-whisky.png'} alt={course.imageAlt} loading="lazy" />
        <div><img src={school.logo} alt={school.name} />
          <span>{education.franchiseBadge}</span>
        </div>
      </div>
      <div>
        <h2 id={active ? 'current-course' : undefined}>{school.name}</h2>
        <p>{course.lead}</p>
        <Details items={items} firstOpen />
        <Link className="atlas-cta" to={'/contact?stage=education&course=' + id}>
          {education.programCta}
        </Link>
      </div>
    </div>
  )
}
