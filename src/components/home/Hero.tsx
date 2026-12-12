import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { useInView } from 'framer-motion'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowRight, ArrowUpRight, Circle, Pause, Play, RotateCcw, X } from 'lucide-react'
import { Link } from '@/components/LocalizedLink'
import CompanyList from '@/components/ecosystem/CompanyList'
import WineryScene from '@/components/home/WineryScene'
import { useLang } from '@/i18n/LanguageContext'
import { brandNames, companiesFor, stages, stageLabels } from '@/lib/stages'

type Tour = { index: number; mode: 'playing' | 'paused' | 'finished'; trace: boolean }
const start: Tour = { index: 0, mode: 'playing', trace: false }

export default function Hero() {
  const { lang } = useLang()
  const copy = stageLabels[lang]
  const [tour, setTour] = useState(start)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const map = useRef<HTMLDivElement>(null)
  const inView = useInView(map, { amount: .4 })
  const [visible, setVisible] = useState(!document.hidden)
  const { index: active, mode } = tour
  const current = stages[active]
  const companies = companiesFor(current)
  const Icon = mode === 'playing' ? Pause : mode === 'finished' ? RotateCcw : Play
  const action = copy.tour[mode]

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // The progress stroke is the clock. Pausing it also preserves the elapsed time.
  function next() {
    setTour(t => {
      if (t.mode !== 'playing') return t
      if (t.index === stages.length - 1) return { ...t, mode: 'finished' }
      return { ...t, index: t.index + 1, trace: true }
    })
  }

  function toggleTour() {
    setTour(t => t.mode === 'finished' ? start : { ...t, mode: t.mode === 'paused' ? 'playing' : 'paused' })
  }

  function stageProps(index: number) {
    const preview = () => {
      if (index === active) return
      setTour({ index, mode: mode === 'finished' ? 'paused' : mode, trace: false })
    }
    return {
      'aria-label': stages[index].title[lang],
      'aria-haspopup': 'dialog' as const,
      'aria-expanded': index === active && open,
      'data-selected': active === index,
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType === 'mouse') preview()
      },
      onFocus: preview,
      onClick: (event: MouseEvent<HTMLButtonElement>) => {
        trigger.current = event.currentTarget
        setTour({ index, mode: mode === 'finished' && index === active ? 'finished' : 'paused', trace: false })
        setOpen(true)
      },
    }
  }

  return (
    <section className="atlas" aria-labelledby="atlas-heading"
      data-tour={mode} data-running={mode === 'playing' && visible && inView && !open}>
      <div className="atlas-width">
        <div className="atlas-scene">
          <h1 id="atlas-heading">{lang === 'ka' ? <>რას<br /> გეგმავთ?</> : <>What are<br /> you planning?</>}</h1>
          <div className="winery-map" ref={map}>
            <img src="/winery.webp" alt={copy.map} width="1351" height="1164" fetchPriority="high" />
            <WineryScene key={current.id} index={active} trace={tour.trace} />
            <button type="button" className="tour-control" onClick={toggleTour} aria-label={action} title={action}>
              <svg aria-hidden="true" className="tour-ring" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="21" />
                <circle key={current.id} className="tour-clock" cx="24" cy="24" r="21" pathLength="1" onAnimationEnd={next} />
              </svg>
              <Icon aria-hidden="true" size={17} strokeWidth={2.3} fill={mode === 'finished' ? 'none' : 'currentColor'} />
            </button>
            {stages.map(({ id, x, y }, i) => (
              <button type="button" className="map-pin" key={id} {...stageProps(i)}
                style={{ left: x + '%', top: y + '%' }}>
                {i + 1}
              </button>
            ))}
          </div>
          <div className="stage-index" role="group" aria-label={copy.more}>
            {stages.map(({ id, title }, i) => (
              <button key={id} type="button" {...stageProps(i)}>
                <Circle className="selection-dot" aria-hidden fill="currentColor" />
                <span className="stage-index-no" aria-hidden>0{i + 1}</span>
                <span>{title[lang]}</span>
                <ArrowUpRight className="stage-arrow" aria-hidden />
              </button>
            ))}
          </div>
        </div>
        <div className="atlas-shelf">
          <div className="shelf-links" key={current.id} aria-label={current.title[lang]} role="group">
            <span className="shelf-label">{current.title[lang]}</span>
            {companies.map(({ logo, id, url }) => (
              <a key={id} href={url} target="_blank" rel="noreferrer">
                {active === 0 && <img alt="" src={logo} />}
                {brandNames[id]}
              </a>
            ))}
          </div>
          <Link to="/ecosystem" className="shelf-all" aria-label={copy.all}>
            <span>{copy.all}</span> <ArrowRight aria-hidden />
          </Link>
        </div>
      </div>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="stage-shade" />
          <Dialog.Content className="stage-detail" onCloseAutoFocus={event => {
            event.preventDefault()
            trigger.current?.focus({ preventScroll: true })
          }}>
            <div className="stage-meta">
              <span>0{active + 1} / 04</span>
              <Dialog.Close aria-label={copy.close}><X /></Dialog.Close>
            </div>
            <Dialog.Title>{current.title[lang]}</Dialog.Title>
            <Dialog.Description>{copy.active}</Dialog.Description>
            <CompanyList companies={companies} />
            <div className="stage-actions">
              <Link to={'/contact?stage=' + current.id} className="atlas-cta">{copy.ask} <ArrowUpRight /></Link>
              <Link to="/ecosystem" className="shelf-all">{copy.all} <ArrowRight /></Link>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
