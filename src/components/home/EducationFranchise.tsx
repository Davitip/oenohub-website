import InstituteLogo from '@/components/education/InstituteLogo'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/components/LocalizedLink'
import { ghostLinkDark } from '@/lib/styles'
import { useLang } from '@/i18n/LanguageContext'

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]


export default function EducationFranchise() {
  const { d } = useLang()
  const images = ['/edu-sommelier.png', '/edu-whisky.png']
  const CARDS = d.home.edu.cards.map((c, i) => ({ ...c, image: images[i], badge: d.home.edu.badge }))
  return (
    <section id="academies" className="relative overflow-hidden bg-cream-100 py-[72px] lg:py-[120px]">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-12">
        {/* centered header */}
        <motion.div
          className="mx-auto mb-14 max-w-2xl text-center"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="mb-3 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.06em] text-gold-600">
            <span className="inline-block h-px w-8 bg-gold-500" />
            {d.home.edu.eyebrow}
            <span className="inline-block h-px w-8 bg-gold-500" />
          </p>
          <h2 className="font-serif text-3xl font-medium text-ink-900 lg:text-[44px] lg:leading-[1.15]">
            {d.home.edu.headingPre}
            <span className="text-gold-600">{d.home.edu.headingItalic}</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-15% 0px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
        >
          {CARDS.map((c, i) => (
            <motion.article
              key={c.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
              }}
              className="group overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/50 hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 max-w-[90%] rounded-full bg-cream-100 px-4 py-2 text-xs font-medium text-burgundy-950">
                  {c.badge}
                </span>
              </div>
              <div className="flex flex-col gap-4 p-8">
                <div><InstituteLogo id={i === 0 ? 'isg' : 'ewa'} /></div>
                <h3 className="font-serif text-2xl font-medium text-ink-900">{c.title}</h3>
                <p className="text-sm leading-[1.7] text-ink-600">{c.body}</p>
                <Link to="/education" className={ghostLinkDark}>
                  {c.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
