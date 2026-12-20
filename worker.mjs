import sections from './src/seo/pages.json' with { type: 'json' }
import profiles from './src/seo/profiles.json' with { type: 'json' }

// Keep query strings (course selections, filters and campaign parameters) intact.
const paths = new Set(Object.keys({...sections, ...profiles}).flatMap(path => [path, '/en' + path]))

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const original = url.href
    if (url.hostname === 'www.oenohub.ge' || url.hostname === 'oenohub.ge') {
      url.hostname = 'oenohub.ge'
      url.protocol = 'https:'
      url.port = ''
    }
    const normalized = url.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') + '/'
    if (paths.has(normalized)) url.pathname = normalized
    if (url.href !== original) return Response.redirect(url.href, 301)
    return env.ASSETS.fetch(request)
  },
}
