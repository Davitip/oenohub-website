import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { useLang } from '@/i18n/LanguageContext'
import { updateHead } from '@/seo/updateHead'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const { lang } = useLang()
  useLayoutEffect(() => { updateHead(pathname, lang) }, [pathname, lang])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
