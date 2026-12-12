import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Search, X } from 'lucide-react'
import CompanyList from '@/components/ecosystem/CompanyList'
import WineryScene from '@/components/home/WineryScene'
import { Link } from '@/components/LocalizedLink'
import { useLang } from '@/i18n/LanguageContext'
import { brandNames, stages, stageLabels, companiesFor } from '@/lib/stages'
import type { CompanyId } from '@/lib/companies'

function normalize(query: string) {
  return query.toLowerCase().replace(/[\s.-]+/g, '')
}

export default function Ecosystem() {
  const { d, lang } = useLang()
  const ka = lang === 'ka'
  const copy = stageLabels[lang]
  const [params, setParams] = useSearchParams()
  const [preview, setPreview] = useState<number | null>(null)
  const selected = stages.find(stage => stage.id === params.get('stage'))
  const query = params.get('q') ?? ''
  const matching = stages.map(stage => companiesFor(stage).filter(({ id, name }) => {
    const terms = [brandNames[id], name, d.companies.items[id].description, stage.title.ka, stage.title.en]
    return terms.some(text => normalize(text).includes(normalize(query)))
  }))
  const list = selected ? matching[stages.indexOf(selected)] : matching.flat()
  const focus = preview ?? (selected ? stages.indexOf(selected) : -1)
  const searchLabel = ka ? 'მოძებნე კომპანია ან მომსახურება' : 'Search companies or services'

  function filter(stage?: string, value = query) {
    const next = new URLSearchParams(params)
    if (stage) next.set('stage', stage)
    else next.delete('stage')
    if (value) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true })
    setPreview(null)
    if (window.scrollY > 110 && document.activeElement?.tagName !== 'INPUT') window.scrollTo(0, 0)
  }

  function showCompany(id: CompanyId | null) {
    setPreview(id === null ? null : stages.findIndex(stage => stage.companies.some(item => item === id)))
  }

  return (
    <div className="inside directory-page">
      <div className="atlas-width">
        <div className="catalog-head">
          <h1>{copy.companies} <sup key={list.length} aria-live="polite">{list.length}</sup></h1>
          <div className="catalog-search" role="search">
            <Search aria-hidden size={24} />
            <input type="search" aria-label={searchLabel} placeholder={searchLabel} maxLength={80}
              value={query} onChange={e => filter(selected?.id, e.target.value)} />
            {query && <button type="button" aria-label={ka ? 'ძიების გასუფთავება' : 'Clear search'}
              onClick={() => filter(selected?.id, '')}><X size={20} /></button>}
          </div>
        </div>
        <div className="catalog-body" data-searching={!!query.trim()}>
          <div className="catalog-nav">
            <div className="catalog-map">
              <img src="/winery.webp" width="1351" height="1164" alt={copy.map} fetchPriority="high" />
              {focus >= 0 && <WineryScene key={focus} index={focus} trace={false} />}
              {stages.map(({ id, x, y, title }, i) => (
                <button type="button" key={id} className="map-pin" data-selected={focus === i}
                  aria-pressed={id === selected?.id} aria-label={title[lang]} style={{ left: x + '%', top: y + '%' }}
                  onClick={() => filter(id === selected?.id ? undefined : id)}>
                  {i + 1}
                </button>
              ))}
            </div>
            <div role="group" aria-label={copy.more} className="stage-filters">
              <button type="button" onClick={() => filter()} aria-pressed={!selected}>
                {copy.all}<span>{matching.flat().length}</span>
              </button>
              {stages.map((stage, i) => (
                <button type="button" key={stage.id} onClick={() => filter(stage.id)}
                  onMouseEnter={() => setPreview(i)} onMouseLeave={() => setPreview(null)}
                  onFocus={() => setPreview(i)} onBlur={() => setPreview(null)}
                  aria-pressed={stage === selected} data-pointed={focus === i}>
                  <span>0{i+1}</span>{stage.title[lang]}
                </button>
              ))}
            </div>
          </div>
          <div className="catalog-results">
            <span role="status" className="sr-only">{copy.companies} {list.length}</span>
            {list.length > 0
              ? <CompanyList key={selected?.id ?? 'all'} companies={list} onPreview={showCompany} />
              : <div className="nothing-found">
                  <h2>{ka ? 'კომპანია ვერ მოიძებნა' : 'No companies found'}</h2>
                  <button type="button" onClick={() => filter(undefined, '')}>{ka ? 'ყველა კომპანიის ჩვენება' : 'Show all companies'}</button>
                </div>}
            <div className="directory-cta">
              <h2>{ka ? 'გჭირდება დახმარება არჩევაში?' : 'Need help choosing?'}</h2>
              <Link className="atlas-cta" to={selected ? '/contact?stage=' + selected.id : '/contact'}>{copy.ask}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
