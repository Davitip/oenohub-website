import { isProposedMark } from '@/lib/companyMarks'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from '@/components/LocalizedLink'
import { useLang } from '@/i18n/LanguageContext'
import { COMPANIES } from '@/lib/companies'

export default function CompaniesCarousel() {
  const { d, lang } = useLang()
  const copy = d.home.carousel
  const track = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)

  // The pinned chain below moves when the full directory opens or closes.
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [expanded])

  function move(direction: number) {
    const row = track.current
    if (!row) return
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left
    const end = row.scrollWidth - row.clientWidth
    let left = row.scrollLeft + direction * step
    if (direction === 1 && row.scrollLeft >= end - 1) left = 0
    if (direction === -1 && row.scrollLeft <= 1) left = end
    row.scrollTo({ left })
  }

  return (
    <section id="companies" aria-labelledby="companies-title" className="page-width py-14 lg:py-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 lg:mb-12">
        <div>
          <p className="mb-4 flex items-center gap-3 text-sm font-medium text-gold-600">
            <span className="h-px w-10 bg-current" />
            {copy.eyebrow}
          </p>
          <h2 id="companies-title" className="text-balance font-serif text-4xl lg:text-5xl">
            {copy.headingPre}<span className="text-burgundy-700">{copy.headingItalic}</span>
          </h2>
        </div>
        <div className="flex w-full items-center justify-between gap-6 sm:w-auto">
          <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}
            aria-controls="company-list" className="border-b border-gold-500 py-1 text-sm font-medium text-burgundy-800 hover:text-gold-700">
            {expanded ? copy.collapse : copy.all}
          </button>
          {!expanded && (
            <div className="flex gap-2">
              <button className="company-arrow" type="button" aria-label={copy.previous} onClick={() => move(-1)}><ArrowLeft /></button>
              <button className="company-arrow" type="button" aria-label={copy.next} onClick={() => move(1)}><ArrowRight /></button>
            </div>
          )}
        </div>
      </div>
      <div id="company-list" ref={track} className={`grid gap-4 ${expanded ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'company-track'}`}>
        {COMPANIES.map(c => (
          <a key={c.id} href={c.url} target="_blank" rel="noreferrer"
            className="group flex snap-start flex-col rounded-2xl border border-cream-200 bg-white p-6 transition-colors hover:border-gold-500 hover:bg-[#fffaf0] focus-visible:outline-offset-[-3px]">
            <div className="mb-6 flex h-14 items-center justify-between">
              <div className="flex h-14 w-4/5 flex-col items-start justify-center gap-1">
                <img src={c.logo} alt="" className="h-14 w-full min-h-0 object-contain object-left" />
                {isProposedMark(c.logo) && (
                  <span className="text-xs text-gold-700">{lang === 'ka' ? 'ლოგოს ვარიანტი' : 'Proposed logo'}</span>
                )}
              </div>
              <ArrowUpRight className="size-5 text-ink-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <h3 className="mb-3 font-serif text-[clamp(1.125rem,1.65vw,1.5rem)] text-burgundy-900">{c.name}</h3>
            <p className="mb-6 text-sm leading-6 text-ink-600">{d.companies.items[c.id].description}</p>
            <span className="mt-auto border-t border-cream-200 pt-4 text-xs font-medium text-gold-700">
              {d.companies.categories[c.category]}
            </span>
          </a>
        ))}
        <Link to="/ecosystem" className="flex min-h-44 snap-start flex-col justify-between rounded-2xl bg-burgundy-900 p-7 text-white transition-colors hover:bg-burgundy-800">
          <ArrowRight className="ml-auto size-7" />
          <span className="font-serif text-2xl">{lang === 'ka' ? 'როგორ მუშაობს ეკოსისტემა' : 'How the ecosystem works'}</span>
        </Link>
      </div>
    </section>
  )
}
