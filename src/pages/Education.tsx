import { useEffect } from 'react'
import { useLocation } from 'react-router'
import EduHero from '@/components/education/EduHero'
import EnrollmentSteps from '@/components/education/EnrollmentSteps'
import InstituteSection from '@/components/education/InstituteSection'

export default function Education() {
  const { hash, key } = useLocation()
  const id = hash === '#ewa' ? 'ewa' : 'isg'
  useEffect(() => {
    if (hash !== '#isg' && hash !== '#ewa') return
    const frame = requestAnimationFrame(() => {
      const chapter = document.getElementById(id)
      chapter?.scrollIntoView()
      chapter?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, id, key])
  return (
    <div className="inside">
      <EduHero selected={id} />
      <InstituteSection id={id} />
      <EnrollmentSteps />
    </div>
  )
}
