import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { routes, sitemap, verifyPage } from './seo.mjs'
import worker from '../worker.mjs'

assert.equal(readFileSync('dist/sitemap.xml', 'utf8'), sitemap)
assert.equal(new Set(routes.map(r => r.meta.title)).size, routes.length)
assert.equal(new Set(routes.map(r => r.meta.description)).size, routes.length)
assert.match(readFileSync('dist/robots.txt', 'utf8'), /Sitemap: https:\/\/oenohub.ge\/sitemap.xml/)
assert.match(readFileSync('dist/404.html', 'utf8'), /noindex/)
const env = { ASSETS: { fetch: request => new Response(request.url) } }
for (const route of routes) {
  verifyPage(readFileSync(join('dist', route.path, 'index.html'), 'utf8'), route)
  const direct = await worker.fetch(new Request(route.url), env)
  assert.equal(direct.status, 200)
  const suffix = '?stage=winery&utm_source=example'
  for (const host of ['http://oenohub.ge', 'https://www.oenohub.ge', 'http://www.oenohub.ge']) {
    for (const path of [route.path, route.path.slice(0,-1), route.path + 'index.html']) {
      const res = await worker.fetch(new Request(host + path + suffix), env)
      assert.equal(res.status, 301)
      assert.equal(res.headers.get('Location'), route.url + suffix)
    }
  }
}
console.log('Verified metadata, assets, language links, sitemap and redirects for', routes.length, 'pages.')
