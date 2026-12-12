import type { Lang } from './LanguageContext'

export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ka'
}

/** All links use the same slash-terminated paths as Cloudflare and the sitemap. */
export function localizedPath(path: string, lang: Lang): string {
  const suffixAt = path.search(/[?#]/)
  const pathname = suffixAt < 0 ? path : path.slice(0, suffixAt)
  const suffix = suffixAt < 0 ? '' : path.slice(suffixAt)
  const rest = pathname.replace(/^\/en(?=\/|$)/, '').replace(/\/+$/, '')
  return (lang === 'en' ? '/en' : '') + rest + '/' + suffix
}
