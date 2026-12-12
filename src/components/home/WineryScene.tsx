import { stages } from '@/lib/stages'

// Coordinates in winery.webp. Each curve meets the pins in the original artwork.
const trails = [
  '',
  'M432 210 C432 404 742 356 743 594',
  'M743 594 C723 729 549 609 473 757',
  'M473 757 C622 981 784 683 986 803',
]

/** Decorative lighting sits in the coordinate space of the printed miniature. */
export default function WineryScene({ index, trace }: { index: number; trace: boolean }) {
  const id = stages[index].id
  return (
    <svg viewBox="0 0 1351 1164" aria-hidden="true" className="winery-light">
      <defs>
        <radialGradient id="sunlight">
          <stop stopColor="#fff9bc" />
          <stop offset=".42" stopColor="#ffc354" stopOpacity=".56" />
          <stop offset="1" stopColor="#ffa52a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tank-shine" x1="0" x2="1">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".52" stopColor="#ffffdf" stopOpacity=".83" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <clipPath id="steel">
          <path d="M618 604L655 579L695 597V680L618 649Z M700 618L744 600L783 617V705Q742 722 700 694Z M768 598L805 578L844 594V682L790 700V610L768 602Z M846 579L863 568L890 580V666L846 675Z" />
        </clipPath>
        <clipPath id="grapevines">
          <path d="M184 268L499 158L804 102L670 271L496 382L179 334Z M109 380L400 359L193 515L32 500Z" />
        </clipPath>
      </defs>

      {id === 'vineyard' && (
        <>
          <g clipPath="url(#grapevines)">
            <ellipse className="vine-sun" cx="345" cy="263" rx="305" ry="230" fill="url(#sunlight)" />
          </g>
          <g className="swallows" fill="currentColor">
            {[0, 1, 2].map(i => (
              <g key={i} transform={['translate(0 0)', 'translate(-50 38) scale(.74)', 'translate(-95 7) scale(.85)'][i]}>
                <path className="wing" d="M0 1 Q-6 -15 -27 -12 Q-9 -9 -2 4 L2 4 Q7 -8 25 -10 Q10 -14 0 1" />
                <path d="M6 1 L0 0 L-8 6 L0 4 Z" />
              </g>
            ))}
          </g>
        </>
      )}
      {id === 'winery' && (
        <>
          <ellipse className="cellar-light" cx="818" cy="492" rx="113" ry="142" fill="url(#sunlight)" />
          <g clipPath="url(#steel)">
            <rect className="steel-shine" x="530" y="550" width="85" height="190" fill="url(#tank-shine)" />
          </g>
        </>
      )}
      {id === 'bottling' && (
        <g className="lamp-light" fill="url(#sunlight)">
          <circle cx="418" cy="689" r="88" />
          <circle cx="505" cy="680" r="57" />
          <circle cx="542" cy="688" r="63" />
          <circle cx="587" cy="699" r="58" />
          <ellipse cx="482" cy="800" rx="190" ry="142" opacity=".45" />
        </g>
      )}
      {id === 'distribution' && (
        <g className="truck-light" fill="url(#sunlight)">
          <ellipse cx="998" cy="925" rx="142" ry="42" transform="rotate(-16 998 925)" />
          <circle cx="1048" cy="877" r="40" />
          <circle cx="1089" cy="886" r="46" />
          <path d="M1047 875l6 3m31 7 8 2" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}

      {trace && trails[index] && (
        <g className="wine-trail" fill="none" strokeLinecap="round">
          <path d={trails[index]} pathLength="1" stroke="#583119" strokeWidth="10" opacity=".5" />
          <path d={trails[index]} pathLength="1" stroke="#fff9e5" strokeWidth="6" />
          <path className="trail-tip" d={trails[index]} pathLength="1" stroke="#ec601a" strokeWidth="12" />
        </g>
      )}
    </svg>
  )
}
