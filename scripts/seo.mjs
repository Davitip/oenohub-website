import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const readData = name => JSON.parse(readFileSync(join(root, 'src/seo', name), 'utf8'))
export const profiles = readData('profiles.json')
const pages = {...readData('pages.json'), ...profiles}
const origin = 'https://oenohub.ge'
export const routes = Object.entries(pages).flatMap(([path, page]) => {
  const alternates = { ka: origin + path, en: origin + '/en' + path, 'x-default': origin + path }
  return ['ka', 'en'].map(lang => ({
    lang, path: (lang === 'en' ? '/en' : '') + path, url: alternates[lang],
    alternates, meta: page[lang], type: page.type, image: page.image,
  }))
})

export const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...routes.flatMap(({ url, alternates }) => [
    '  <url>', '    <loc>' + url + '</loc>',
    ...Object.entries(alternates).map(([lang, href]) =>
      '    <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + href + '"/>'),
    '  </url>',
  ]), '</urlset>', '',
].join('\n')

// A browserless build must never publish stale snapshots with missing bundles.
export function verifyPage(html, route) {
  const { url, lang, alternates, type, meta, image } = route
  const once = value => assert.equal(html.split(value).length - 1, 1, url + ' expected one ' + value)
  once('<html lang="' + lang + '"')
  once('<h1')
  once('<title>' + meta.title + '</title>')
  once('name="description" content="' + meta.description + '"')
  once('rel="canonical" href="' + url + '"')
  once('property="og:url" content="' + url + '"')
  for (const [code, href] of Object.entries(alternates)) {
    once('rel="alternate" hreflang="' + code + '" href="' + href + '"')
  }
  once('type="application/ld+json"')
  const json = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)
  const graph = JSON.parse(json[1])['@graph']
  assert(graph.some(node => node['@type'] === type && node.url === url && node.inLanguage === lang))
  assert(!html.includes('noindex'), url + ' must be indexable')
  assert(html.includes('src="' + image + '"'), url + ' missing primary image')
  assert.match(html, /src="\/assets\/index-[^"]+\.js"/)
  for (const [, file] of html.matchAll(/(?:href|src)="\/(assets\/[^"]+|[^"?]+\.(?:webp|svg|png|jpg))"/g)) {
    assert(existsSync(join(root, 'dist', file)), url + ' references missing file ' + file)
  }
  for (const [, path] of html.matchAll(/<a [^>]*?href="(\/[^?#"]*)/g)) {
    assert(routes.some(r => r.path === path), url + ' links to noncanonical URL ' + path)
  }
}
