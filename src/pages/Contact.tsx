import { useEffect } from 'react'
import { useLocation } from 'react-router'
import ContactForm from '@/components/contact/ContactForm'
import ContactHero from '@/components/contact/ContactHero'
import Faq from '@/components/contact/Faq'

export default function Contact() {
  const { search, hash } = useLocation()
  useEffect(() => {
    if (!new URLSearchParams(search).has('stage') && hash !== '#write') return
    const frame = requestAnimationFrame(() => document.getElementById('write')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [search, hash])
  return (
    <div className="inside">
      <ContactHero />
      <ContactForm key={search} />
      <Faq />
    </div>
  )
}
