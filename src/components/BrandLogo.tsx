// An explicit preview URL tries a mark for this tab without changing the site default.
const variant = new URLSearchParams(window.location.search).get('logo')
const preview = variant && ['1', '2', '3'].includes(variant) ? variant : '3'

export default function BrandLogo({ reverse = false, footer = false }) {
  return (
    <img src={`/logos/${preview}${reverse ? '-reverse' : ''}.svg`} alt="OenoHub.ge"
      className={footer ? 'w-40 self-start' : 'w-full'} />
  )
}
