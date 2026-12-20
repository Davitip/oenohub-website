import type { Lang } from '@/i18n/LanguageContext'
import { localizedPath } from '@/i18n/localePath'
import sections from './pages.json'
import profilesJson from './profiles.json'
import { answerFor, fieldGuideFor } from './answers'
import { byId, profiles, entity, entityId, network } from './directory'
import { allListings } from '@/lib/stages'
import { makers } from '@/lib/partners'

const pages = {...sections,...profilesJson}

const origin = 'https://oenohub.ge'
const organization = {
  '@type': 'Organization', '@id': origin + '/#organization',
  name: 'OenoHub.ge', alternateName: 'OenoHub', url: origin + '/',
  logo: origin + '/logos/3.svg', email: 'info@oenohub.ge',
  address: { '@type': 'PostalAddress', addressLocality: 'Tbilisi', addressCountry: 'GE' },
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+995510102090', contactType: 'sales', availableLanguage: ['ka', 'en'] },
    { '@type': 'ContactPoint', telephone: '+995577141487', contactType: 'customer service', availableLanguage: ['ka', 'en'] },
  ],
}
const website = {
  '@type': 'WebSite', '@id': origin + '/#website',
  name: 'OenoHub.ge', alternateName: 'OenoHub', url: origin + '/',
  publisher: { '@id': organization['@id'] }, inLanguage: ['ka', 'en'],
}

function meta(key: string, content: string) {
  const attr = key.startsWith('og:') ? 'property' : 'name'
  const node = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`) ?? document.createElement('meta')
  node.setAttribute(attr, key)
  node.content = content
  if (!node.isConnected) document.head.append(node)
}

function link(url: string, lang?: string) {
  const selector = lang ? `link[rel="alternate"][hreflang="${lang}"]` : 'link[rel="canonical"]'
  const node = document.head.querySelector<HTMLLinkElement>(selector) ?? document.createElement('link')
  node.rel = lang ? 'alternate' : 'canonical'
  if (lang) node.hreflang = lang
  node.href = url
  if (!node.isConnected) document.head.append(node)
}

// Prerendering and client navigation use the same data. Query filters and
// fragments never become new indexable pages or new structured-data IDs.
export function updateHead(pathname: string, lang: Lang) {
  const path = localizedPath(pathname, 'ka')
  if (!Object.hasOwn(pages, path)) return
  const page = pages[path as keyof typeof pages]
  const { title, description, label } = page[lang]
  const profile = 'id' in page ? byId(page.id) : null
  const parent = profile?.stage === 'education' ? '/education/' : '/ecosystem/'
  const url = origin + localizedPath(path, lang)
  const home = origin + localizedPath('/', lang)
  const ka = lang === 'ka'

  document.documentElement.lang = lang
  document.title = title
  link(url)
  link(origin + path, 'ka')
  link(origin + localizedPath(path, 'en'), 'en')
  link(origin + path, 'x-default')
  meta('description', description)
  meta('og:locale', ka ? 'ka_GE' : 'en_US')
  meta('og:locale:alternate', ka ? 'en_US' : 'ka_GE')
  meta('og:url', url)
  for (const prefix of ['og', 'twitter']) {
    meta(prefix + ':title', title)
    meta(prefix + ':description', description)
    meta(prefix + ':image:alt', profile ? label+' — '+profile[lang].topic : ka ? 'OenoHub.ge — ღვინისა და აგროინდუსტრიის ეკოსისტემა' : 'OenoHub.ge — Wine and agriculture network in Georgia')
  }

  const social = profile ? page.image : '/og-cover.png'
  const ext = social.split('.').at(-1)
  meta('og:image', origin + social)
  meta('og:image:type', ext === 'jpg' ? 'image/jpeg' : 'image/' + ext)
  meta('twitter:image', origin + social)
  for (const [key,size] of [['og:image:width','1200'],['og:image:height','630']]) {
    if (profile) document.querySelector('meta[property="'+key+'"]')?.remove()
    else meta(key,size)
  }
  const breadcrumb = {
    '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: pages['/'][lang].label, item: home },
      ...(profile ? [{'@type':'ListItem',position:2,name:pages[parent][lang].label,item:origin+localizedPath(parent,lang)}] : []),
      { '@type': 'ListItem', position: profile ? 3 : 2, name: label, item: url },
    ],
  }
  const guide = profile ? fieldGuideFor(profile.id,lang) : null
  const reference = profile ? answerFor(profile.id,lang) : null
  const listing = path === '/about/' ? network
    : path === '/ecosystem/' ? allListings.map(b=>byId(b.id))
    : path === '/education/' ? profiles.filter(p=>p.stage==='education')
    : path === '/smart-farming/' ? [byId('vineai'),byId('agroai')]
    : path === '/' ? Object.keys(makers).map(byId) : []
  const list = {
    '@type':'ItemList', '@id':url+'#list',
    name: path==='/about/' ? (ka?'OenoHub-ის კომპანიები':'OenoHub companies')
      : path==='/' ? (ka?'საერთაშორისო პარტნიორები':'International partners') : label,
    numberOfItems:listing.length,
    itemListElement:listing.map((p,i)=>({
      '@type':'ListItem',position:i+1,name:p[lang].label,
      url:origin+localizedPath(p.path,lang),item:{'@id':entityId(p)},
    })),
  }
  const current = {
    '@type': page.type, '@id': url + '#webpage', url, name: title, description,
    inLanguage: lang, isPartOf: { '@id': website['@id'] },
    primaryImageOfPage: { '@type': 'ImageObject', url: origin + page.image },
    ...(guide ? {relatedLink:guide.url} : {}),
    ...(profile ? {mainEntity:{'@id':entityId(profile)}} : {}),
    ...(reference ? {hasPart:{
      '@type':'Question',name:reference.question,inLanguage:lang,
      acceptedAnswer:{'@type':'Answer',text:reference.answer,
        ...(profile?.id==='winehub'?{}:{citation:reference.url})}
    }} : {}),
    ...(listing.length ? {[path==='/'||path==='/about/'?'mentions':'mainEntity']:{'@id':list['@id']}} : {}),
    ...(path === '/' ? {} : { breadcrumb: { '@id': breadcrumb['@id'] } }),
    ...(path === '/about/' || path === '/contact/' ? { about: { '@id': organization['@id'] } } : {}),
  }
  const graph = [organization, website, current, ...(path === '/' ? [] : [breadcrumb]),
    ...(profile ? [entity(profile,lang)] : []),
    ...(listing.length ? [list,...listing.map(p=>entity(p,lang))] : [])]
  const script = document.getElementById('site-schema') ?? document.createElement('script')
  script.id = 'site-schema'
  script.setAttribute('type', 'application/ld+json')
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
  if (!script.isConnected) document.head.append(script)
}
