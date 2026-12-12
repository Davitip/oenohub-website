import { useLang } from '@/i18n/LanguageContext'
import { Link } from '@/components/LocalizedLink'
import Chapter from '@/components/Chapter'
import Details from '@/components/Details'

export default function EnrollmentSteps() {
  const { d: { education: { audience, steps } }, lang } = useLang()
  const ka = lang === 'ka'
  return (
    <Chapter className="atlas-width study-guide">
      <div>
        <h2>{ka ? 'ვისთვისაა კურსები?' : 'Who can join?'}</h2>
        <Details items={audience.items.map(i => ({ title: i.title, body: i.desc }))} />
      </div>
      <div>
        <h2>{ka ? 'როგორ ჩავეწერო?' : 'How do I enroll?'}</h2>
        <ol>
          {steps.items.map(({ title, desc }, i) =>
            <li key={title}><span>0{i+1}</span><div><strong>{title}</strong><p>{desc}</p></div></li>)}
        </ol>
        <Link className="text-action" to="/contact?stage=education">{ka ? 'კონსულტაციის მოთხოვნა' : 'Request a consultation'}</Link>
      </div>
    </Chapter>
  )
}
