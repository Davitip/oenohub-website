import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { Link } from '@/components/LocalizedLink'
import Chapter from '@/components/Chapter'
import { stages, companiesFor, brandNames } from '@/lib/stages'
import { institutes } from '@/lib/partners'
import { useLang } from '@/i18n/LanguageContext'

const INITIAL = { name: '', email: '', phone: '', topic: '', message: '' }
type Field = keyof typeof INITIAL
type ErrorKey = 'errName' | 'errEmail' | 'errEmailFormat' | 'errTopic' | 'errMessage'
type Errors = Partial<Record<Field, ErrorKey>>

function validate(data: typeof INITIAL): Errors {
  const errors: Errors = {}
  if (!data.topic) errors.topic = 'errTopic'
  if (!data.name.trim()) errors.name = 'errName'
  if (!data.email.trim()) errors.email = 'errEmail'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'errEmailFormat'
  if (!data.message.trim()) errors.message = 'errMessage'
  return errors
}

export default function ContactForm() {
  const { d, lang } = useLang()
  const ka = lang === 'ka'
  const [params] = useSearchParams()
  const requested = params.get('stage')
  const course = params.get('course')
  const f = d.contact.form
  const topics = [
    ...stages.map(item => ({ id: item.id, label: item.title[lang] })),
    ...f.topics.map((label, i) => ({ id: ['general', 'tech', 'packaging', 'logistics', 'education', 'partner'][i], label: label.split(' (')[0] })),
    { id: 'isg', label: d.education.hero.primary + ' · ISG' },
    { id: 'ewa', label: d.education.hero.secondary + ' · EWA' },
  ]
  const [values, setValues] = useState(() => ({
    ...INITIAL, topic: requested === 'education' && (course === 'isg' || course === 'ewa')
      ? course : topics.find(({ id }) => id === requested)?.id ?? '',
  }))
  const [submitted, setSubmitted] = useState(false)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const errors = validate(values)
  const related = ({ tech: 'vineyard', logistics: 'distribution', packaging: 'bottling' } as Record<string, string>)[values.topic]
  const stage = stages.find(item => item.id === (related || values.topic))
  const schools = (['isg', 'ewa'] as const).filter(id => values.topic === 'education' || values.topic === id)

  function field(key: Field) {
    const issue = errors[key]
    return {
      name: key,
      value: values[key],
      'aria-invalid': !!(issue && (submitted || touched[key])),
      'aria-describedby': issue && (submitted || touched[key]) ? 'error-' + key : undefined,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setValues({ ...values, [key]: event.target.value }),
      onBlur: () => { if (values[key]) setTouched({ ...touched, [key]: true }) },
    }
  }

  function message(key: Field) {
    const issue = errors[key]
    return issue && (submitted || touched[key]) && <span role="alert" id={'error-' + key} className="form-error">{f[issue]}</span>
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    const invalid = Object.keys(errors)[0]
    if (invalid) {
      event.currentTarget.querySelector<HTMLElement>('[name="' + invalid + '"]')?.focus()
      return
    }
    const topic = topics.find(t => t.id === values.topic)?.label ?? f.title
    const subject = values.topic === 'ewa' || values.topic === 'isg' ? institutes[values.topic].name + ' · ' + topic : topic
    const body = [values.message.trim(), '', values.name, values.email, values.phone].join('\r\n')
    window.location.href = 'mailto:info@oenohub.ge?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  }

  return (
    <Chapter id="write" className="letter">
      <div className="atlas-width split">
        <div className="letter-notes">
          <h2>{ka ? 'წერილის მომზადება' : 'Draft your email'}</h2>
          <p>{f.mailHint}</p>
          <div key={values.topic} className="related" aria-live="polite">
            {stage && <>
              <h3>{ka ? 'შესაბამისი კომპანიები' : 'Related companies'}</h3>
              {companiesFor(stage).map(c => <a key={c.id} href={c.url} target="_blank" rel="noreferrer">{brandNames[c.id]}<ArrowUpRight aria-hidden /></a>)}
            </>}
            {schools.map(id => <Link key={id} to={'/education#' + id}>{institutes[id].name}<ArrowUpRight aria-hidden /></Link>)}
            {!schools.length && !stage && <Link to="/ecosystem">{ka ? 'ყველა კომპანია' : 'All companies'}<ArrowUpRight aria-hidden /></Link>}
          </div>
        </div>
        <form onSubmit={submit} noValidate>
          <label><span>{f.topic}</span>
            <span className="subject-wrap">
              <select required {...field('topic')}>
                <option value="" disabled>{f.topicPh}</option>
                {topics.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
              <ChevronDown aria-hidden />
            </span>
            {message('topic')}
          </label>
          <label><span>{f.name}</span>
            <input type="text" required autoComplete="name" placeholder={f.namePh} {...field('name')} />
            {message('name')}
          </label>
          <div className="form-pair">
            <label><span>{f.email}</span>
              <input type="email" required autoComplete="email" placeholder="name@example.ge" {...field('email')} />
              {message('email')}
            </label>
            <label><span>{f.phone}</span>
              <input type="tel" autoComplete="tel" placeholder={f.phonePh} {...field('phone')} />
            </label>
          </div>
          <label><span>{f.message}</span>
            <textarea required rows={4} placeholder={f.messagePh} {...field('message')} />
            {message('message')}
          </label>
          <button type="submit" className="atlas-cta">{f.submit}</button>
        </form>
      </div>
    </Chapter>
  )
}
