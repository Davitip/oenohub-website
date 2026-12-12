import { useState } from 'react'
import * as Accordion from '@radix-ui/react-accordion'
import { ArrowUpRight } from 'lucide-react'
import Chapter from '@/components/Chapter'
import { Link } from '@/components/LocalizedLink'
import { useLang } from '@/i18n/LanguageContext'

const scenes = ['/estate.webp', '/corks.webp', '/cellar.webp', '/casks.webp', '/edu-sommelier.png']
const destinations = ['/ecosystem', '/ecosystem?stage=bottling', '/ecosystem?stage=winery', '/ecosystem?stage=distribution', '/education']

export default function Timeline() {
  const { d, lang } = useLang()
  const ka = lang === 'ka'
  const [active, setActive] = useState('0')
  const timeline = d.about.timeline.stages
  return (
    <Chapter className="chronicle" id="story">
      <div className="atlas-width">
        <h2>{d.about.story.heading}</h2>
        <p className="chronicle-intro">{ka
          ? 'საქართველოში ღვინის დაყენების ტრადიცია 8 000 წელს ითვლის. ჩვენი ისტორია მცირე მარნებთან თანამშრომლობით დაიწყო. დღეს მათ გვერდით ვდგავართ ვენახის მოვლიდან ღვინის გაყიდვამდე.'
          : 'Georgia has made wine for 8,000 years. Our own story began with small wineries. Today we work alongside them from vineyard care to distribution.'}</p>
        <div className="chronicle-body">
          <div className="story-frame">
            <img key={active} src={scenes[+active]} alt="" loading="lazy" />
            <div className="story-track" aria-hidden>
              {timeline.map((step, i) => <span key={step.title} data-current={i <= +active} />)}
            </div>
          </div>
          <Accordion.Root className="ink-details" type="single" value={active} onValueChange={setActive}>
            {timeline.map(({ title, text }, i) =>
              <Accordion.Item className="ink-detail" key={i} value={String(i)}>
                <Accordion.Header>
                  <Accordion.Trigger>
                    <span className="index-no">0{i+1}</span>{title}<span className="story-marker" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content forceMount>
                  <div>
                    <p>{text}</p>
                    <Link to={destinations[i]} className="story-link">
                      {i === 4 ? (ka ? 'სასწავლო პროგრამები' : 'Explore courses') : (ka ? 'კომპანიების ნახვა' : 'Explore companies')}
                      <ArrowUpRight aria-hidden size={18} />
                    </Link>
                  </div>
                </Accordion.Content>
              </Accordion.Item>)}
          </Accordion.Root>
        </div>
      </div>
    </Chapter>
  )
}
