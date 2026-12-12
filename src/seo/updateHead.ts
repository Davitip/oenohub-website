import type { Lang } from '@/i18n/LanguageContext'
import { localizedPath } from '@/i18n/localePath'
import pages from './pages.json'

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
    meta(prefix + ':image:alt', ka ? 'OenoHub.ge — ღვინისა და აგროინდუსტრიის ეკოსისტემა' : 'OenoHub.ge — Wine and agriculture network in Georgia')
  }

  const breadcrumb = {
    '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: pages['/'][lang].label, item: home },
      { '@type': 'ListItem', position: 2, name: label, item: url },
    ],
  }
  const current = {
    '@type': page.type, '@id': url + '#webpage', url, name: title, description,
    inLanguage: lang, isPartOf: { '@id': website['@id'] },
    primaryImageOfPage: { '@type': 'ImageObject', url: origin + page.image },
    ...(path === '/' ? {} : { breadcrumb: { '@id': breadcrumb['@id'] } }),
    ...(path === '/about/' || path === '/contact/' ? { about: { '@id': organization['@id'] } } : {}),
  }
  const graph = [organization, website, current, ...(path === '/' ? [] : [breadcrumb])]
  const script = document.getElementById('site-schema') ?? document.createElement('script')
  script.id = 'site-schema'
  script.setAttribute('type', 'application/ld+json')
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
  if (!script.isConnected) document.head.append(script)
}
