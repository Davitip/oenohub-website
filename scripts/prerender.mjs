/** Render each public URL from the same empty Vite shell. Router navigation
 * and static documents share one metadata implementation in src/seo. */
import { createServer } from 'node:http'
import { createReadStream, existsSync } from 'node:fs'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { routes, sitemap, verifyPage } from './seo.mjs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const SNAPSHOTS = path.join(ROOT, 'prerendered')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.ico': 'image/x-icon',
}

function serveDist() {
  return createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname)
      const rel = path.normalize(urlPath).replace(/^([/\\])+/, '')
      const candidates = [
        path.join(DIST, rel),
        path.join(DIST, `${rel}.html`),
        path.join(DIST, rel, 'index.html'),
      ]
      for (const candidate of candidates) {
        if (!candidate.startsWith(DIST)) continue
        const st = await stat(candidate).catch(() => null)
        if (st?.isFile()) {
          res.writeHead(200, { 'content-type': MIME[path.extname(candidate)] || 'application/octet-stream' })
          createReadStream(candidate).pipe(res)
          return
        }
      }
      // SPA fallback
      res.writeHead(200, { 'content-type': MIME['.html'] })
      createReadStream(path.join(DIST, 'index.html')).pipe(res)
    } catch (err) {
      res.writeHead(500).end(String(err))
    }
  })
}

async function launchBrowser() {
  const candidates = [process.env.CHROMIUM_PATH, '/usr/bin/chromium',
    '/usr/bin/chromium-browser', '/usr/bin/google-chrome'].filter(Boolean)
  for (const executablePath of [...candidates, undefined]) {
    if (executablePath && !existsSync(executablePath)) continue
    try {
      return await chromium.launch({ executablePath })
    } catch (error) {
      console.warn('[prerender]', error.message.split('\n')[0])
    }
  }
  return null
}

async function render(browser) {
  const server = serveDist()
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })
  const base = 'http://127.0.0.1:' + server.address().port
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    const failures = []
    page.on('pageerror', e => { failures.push(e.message); console.error(page.url(), e.message) })
    const docs = []
    for (const route of routes) {
      console.log('[prerender]', route.path)
      await page.goto(base + route.path, { waitUntil: 'domcontentloaded' })
      await page.waitForSelector('main h1')
      await page.waitForSelector('#site-schema', { state: 'attached' })
      await page.evaluate(() => document.fonts.ready)
      if (failures.length) throw new Error(failures.join('\n'))
      // Help browsers discover the primary image before the module scripts.
      await page.evaluate(image => {
        const hint = document.createElement('link')
        hint.rel = 'preload'
        hint.as = 'image'
        hint.href = image
        hint.fetchPriority = 'high'
        document.head.querySelector('meta[name=viewport]').after(hint)
      }, route.image)
      docs.push((await page.content()).replace(/^[ \t]+$/gm, ''))
    }
    return docs
  } finally {
    server.close()
  }
}

async function main() {
  // Cloudflare builds restore the reviewed HTML without a Chromium download.
  const restore = process.env.PRERENDER_FROM_SNAPSHOTS === '1' || process.env.WORKERS_CI === '1'
  const browser = restore ? null : await launchBrowser()
  try {
    const docs = browser ? await render(browser) : await Promise.all(routes.map(route =>
      readFile(path.join(SNAPSHOTS, route.path, 'index.html'), 'utf8')))
    docs.forEach((doc, i) => verifyPage(doc, routes[i]))
    for (const dir of browser ? [DIST, SNAPSHOTS] : [DIST]) {
      for (const [i, route] of routes.entries()) {
        const folder = path.join(dir, route.path)
        await mkdir(folder, { recursive: true })
        await writeFile(path.join(folder, 'index.html'), docs[i])
      }
    }
    await writeFile(path.join(DIST, 'sitemap.xml'), sitemap)
    console.log('[prerender]', browser ? 'Rendered' : 'Restored', docs.length, 'verified snapshots')
  } finally {
    await browser?.close()
  }
}

await main()
