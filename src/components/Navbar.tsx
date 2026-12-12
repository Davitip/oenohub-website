import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link as LanguageLink, useLocation } from 'react-router'
import { localizedPath } from '@/i18n/localePath'
import BrandLogo from '@/components/BrandLogo'
import { Link, NavLink } from '@/components/LocalizedLink'
import { useLang } from '@/i18n/LanguageContext'
import { stageLabels } from '@/lib/stages'

export default function Navbar() {
  const { lang, d: { nav } } = useLang()
  const { pathname, search, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const links = [
    { to: '/ecosystem', label: stageLabels[lang].companies },
    { to: '/education', label: nav.education },
    { to: '/about', label: nav.about },
  ]

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 960px)')
    const close = () => setOpen(false)
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); menu.current?.focus() }
    }
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', escape)
    window.addEventListener('popstate', close)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('keydown', escape)
      window.removeEventListener('popstate', close)
    }
  }, [open])

  return (
    <header className="site-mast" onBlur={e => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <div className="atlas-width nav-row">
        <Link to="/" onClick={() => setOpen(false)} aria-label={nav.logoAria} className="mast-logo"><BrandLogo /></Link>
        <nav aria-label={nav.mainNavAria} className="mast-nav">
          {links.map(({ to, label }) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <div className="mast-end">
          <div role="group" aria-label={nav.switchLangAria} className="mast-langs">
            {(['ka', 'en'] as const).map(l => (
              <LanguageLink key={l} to={localizedPath(pathname, l) + search + hash} hrefLang={l}
                aria-label={l === 'ka' ? 'ქართული' : 'English'} aria-current={lang === l ? 'page' : undefined}
                onClick={() => setOpen(false)}>{l.toUpperCase()}</LanguageLink>
            ))}
          </div>
          <NavLink to="/contact" className="atlas-cta mast-contact">
            {nav.contact} <ArrowUpRight aria-hidden />
          </NavLink>
          <button className="mast-toggle" ref={menu} type="button" aria-label={open ? nav.closeMenu : nav.openMenu}
            aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <>
          <div className="nav-veil" onClick={() => setOpen(false)} aria-hidden />
          <nav id="mobile-nav" aria-label={nav.mobileNavAria} className="mobile-nav" data-lenis-prevent>
            {[{ to: '/', label: nav.home }, ...links, { to: '/contact', label: nav.contact }].map(({ to, label }) => (
              <NavLink key={to} to={to} end onClick={() => setOpen(false)}>
                {label} <ArrowUpRight aria-hidden />
              </NavLink>
            ))}
          </nav>
        </>
      )}
    </header>
  )
}
