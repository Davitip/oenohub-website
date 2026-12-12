import Counter from '@/components/Counter'
import { Cpu, GraduationCap, Network, Warehouse } from 'lucide-react'
import { useLang } from '@/i18n/LanguageContext'

const facts = [
  { icon: Network, value: 11 },
  { icon: GraduationCap, value: 2 },
  { icon: Warehouse, value: 200 },
  { icon: Cpu, value: 21 },
]

export default function TrustStrip() {
  const { d: { home: { trust } } } = useLang()
  return (
    <section id="facts" className="border-b border-black/10 bg-cream-100">
      <div className="page-width grid grid-cols-2 gap-y-7 py-8 lg:grid-cols-4 lg:py-11">
        {facts.map(({ icon: Icon, value }, i) => (
          <div key={value} className="flex flex-col justify-center gap-2 px-1 sm:px-3 text-center even:border-l sm:flex-row sm:items-center sm:gap-4 sm:text-left lg:border-l lg:px-6 lg:first:border-0 xl:gap-5">
            <Icon className="mx-auto size-7 shrink-0 text-gold-600 sm:mx-0 xl:size-9" strokeWidth={1.3} aria-hidden />
            <div className="flex flex-col-reverse gap-2">
              <span className="text-sm text-ink-600">{trust.facts[i]}</span>
              <span className="font-serif text-3xl leading-none text-burgundy-900 xl:text-4xl">
                <Counter value={value} duration={.85} />{value === 200 && <span className="text-2xl">{trust.areaSuffix}</span>}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
