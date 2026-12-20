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
// Worker unit tests only matter if Cloudflare actually routes these paths to it.
const patterns = JSON.parse(readFileSync('wrangler.jsonc','utf8')).assets.run_worker_first
for (const route of routes) {
  for(const path of [route.path,route.path.replace(/(.)\/$/,'$1'),route.path+'index.html']) {
    assert(patterns.some(p=>p.endsWith('*')?path.startsWith(p.slice(0,-1)):p===path), 'Worker bypassed for '+path)
  }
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

// Profiles must be reachable from a real, unfiltered landing page before JS runs.
for (const prefix of ['', '/en']) {
  const get = path => readFileSync(join('dist',prefix,path,'index.html'),'utf8')
  const graphOf = html => JSON.parse(html.match(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1])['@graph']
  const names = new Set()
  for (const parent of ['/ecosystem/', '/education/']) {
    const html = get(parent)
    const list = graphOf(html).find(node => node['@type'] === 'ItemList')
    const children = routes.filter(r => r.path.startsWith(prefix+parent) && r.path !== prefix+parent)
    assert(children.length > 0)
    assert.deepEqual(list.itemListElement.map(i => i.url).sort(),children.map(r=>r.url).sort())
    for (const child of children) {
      const path = child.path.slice(prefix.length)
      assert(html.includes('href="'+child.path+'"'),child.url+' missing parent link')
      const page = get(path)
      const graph = graphOf(page)
      const ref = graph.find(n=>n['@type']==='ItemPage').mainEntity['@id']
      const item = graph.find(n=>n['@id']===ref)
      assert.equal(item.name,child.meta.label)
      assert(!names.has(item.name))
      names.add(item.name)
      assert(page.includes(child.meta.lead) && page.includes(child.meta.prepare),child.url)
      assert.equal(graph.find(n=>n['@type']==='BreadcrumbList').itemListElement[1].item, 'https://oenohub.ge'+prefix+parent)
      assert(page.includes('href="'+prefix+parent+'"'))
      assert(!page.includes('gsconsulting.ge') && !page.includes('chatgpt.site'))
      assert(!item.logo?.includes('-proposal.'))
    }
  }
  console.log(names.size,'unique businesses linked and prerendered for',prefix||'/')
}

for (const prefix of ['', '/en']) {
  const dir = readFileSync(join('dist',prefix,'about/index.html'),'utf8')
  const json = doc => JSON.parse(doc.match(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1])['@graph']
  const members = json(dir).find(item=>item['@type']==='ItemList').itemListElement
  assert.equal(new Set(members.map(m=>m.url)).size,11)
  for (const {url} of members) {
    const path = new URL(url).pathname
    assert(dir.includes('href="'+path+'"'))
    const profile = readFileSync(join('dist',path,'index.html'),'utf8')
    const q = json(profile).find(i=>i['@type']==='ItemPage').hasPart
    const body = profile.split('<body')[1]
    assert(body.includes(q.name) && body.includes(q.acceptedAnswer.text),url)
    if(q.acceptedAnswer.citation)assert(body.includes('href="'+q.acceptedAnswer.citation.replaceAll('&','&amp;')+'"'),url)
  }
}

for (const prefix of ['', '/en']) {
  const guide = readFileSync(join('dist',prefix,'guides/index.html'),'utf8').split('<body')[1]
  const links = new Set([...guide.matchAll(/href="([^"]*\/ecosystem\/[^"/]+\/)"/g)].map(m=>m[1]))
  const brands=routes.filter(r=>r.path.startsWith(prefix+'/ecosystem/') && r.path!==prefix+'/ecosystem/')
  assert.deepEqual(links, new Set(brands.map(r=>r.path)))
  assert(guide.includes('class="batch-results"'))
}

const guides = JSON.parse(readFileSync('src/seo/fieldGuides.json','utf8'))
const businessProfiles = Object.entries(JSON.parse(readFileSync('src/seo/profiles.json','utf8')))
for (const prefix of ['', '/en']) {
  const home = readFileSync(join('dist',prefix,'index.html'),'utf8')
  const directory = home.split('id="home-companies"')[1].split('</section>')[0]
  const profiles = businessProfiles.filter(([,record]) => guides[record.id] || record.id==='winehub')
  assert.equal(profiles.length,11)
  for (const [path,record] of profiles) {
    assert(directory.includes('href="'+prefix+path+'"'),path)
    if(!guides[record.id])continue
    const page=readFileSync(join('dist',prefix,path,'index.html'),'utf8')
    const guide=guides[record.id][prefix?'en':'ka']
    assert(page.includes('href="'+guide.url+'"') && page.includes('"relatedLink":"'+guide.url+'"') && page.includes(guide.title))
  }
}
