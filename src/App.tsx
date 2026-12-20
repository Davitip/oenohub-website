import { useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import { useLang } from '@/i18n/LanguageContext'
import { updateHead } from '@/seo/updateHead'
import { Head, Foot } from '@/edition/ui'
import { Guide } from '@/edition/Guide'
import { Home } from '@/edition/Home'
import { profiles } from '@/seo/directory'
import { Business } from '@/edition/Profile'
import { Catalog } from '@/edition/Catalog'
import { Farm, School, About, Contact } from '@/edition/Inside'

const pages = [
  ['/', Home],
  ['/guides', Guide],
  ['/ecosystem', Catalog],
  ['/smart-farming', Farm],
  ['/education', School],
  ['/about', About],
  ['/contact', Contact],
] as const

export default function App() {
  const { lang } = useLang()
  const { hash, pathname } = useLocation()
  useLayoutEffect(() => updateHead(pathname, lang), [pathname, lang])
  // A search query update must not move the page or interrupt typing.
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' })
    } else window.scrollTo({top: 0, behavior: 'instant'})
  }, [pathname, hash])
  return (
    <div id="top">
      <Head />
      <main key={pathname}>
        <Routes>
          {['','/en'].flatMap(prefix => pages.map(([path, Page]) =>
            <Route key={prefix + path} path={prefix + path} element={<Page />} />
          ))}
          {['','/en'].flatMap(prefix => profiles.map(item =>
            <Route key={prefix + item.path} path={prefix + item.path} element={<Business item={item} />} />
          ))}
        </Routes>
      </main>
      <Foot />
    </div>
  )
}
