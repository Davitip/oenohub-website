import { useRef, type ComponentPropsWithoutRef } from 'react'
import { useInView } from 'framer-motion'

/** Progressive enhancement. The full content remains visible without animation. */
export default function Chapter({ className = '', ...props }: ComponentPropsWithoutRef<'section'>) {
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref, { once: true, margin: '0px 0px -5% 0px' })
  return <section {...props} ref={ref} className={'chapter ' + className} data-seen={visible} />
}
