import Chapter from '@/components/Chapter'
import Details from '@/components/Details'
import { useLang } from '@/i18n/LanguageContext'

export default function Faq() {
  const { d: { contact: { faq } } } = useLang()
  return (
    <Chapter className="atlas-width split contact-faq">
      <h2>{faq.heading}</h2>
      <Details items={faq.items.map(({ q, a }) => ({ title: q, body: a }))} />
    </Chapter>
  )
}
