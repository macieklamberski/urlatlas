import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

const hosts = {
  tenant: [getBrandDomainCheck('seesaa'), 'iiblog.jp', 'sokuho.org', 'stablo.jp', 'xblog.jp'],
}

// The certificate the blogs share leaves out stablo.jp, so its blogs serve feeds over http.
const stabloHostRegex = /^[^.]+\.stablo\.jp$/i

const feeds = feedRows([
  {
    key: 'posts',
    main: 'http://{host}/index20.rdf',
    format: 'rss',
    checks: { host: stabloHostRegex },
  },
  { key: 'posts', main: 'https://{host}/index20.rdf', format: 'rss' },
  {
    key: 'posts',
    main: 'http://{host}/index.rdf',
    format: 'rdf',
    checks: { host: stabloHostRegex },
  },
  { key: 'posts', main: 'https://{host}/index.rdf', format: 'rdf' },
  // The podcast feed, RSS 2.0 despite its `.rdf` name. A blog that never set one up mostly
  // answers 404, which discovery drops.
  {
    key: 'podcast',
    main: 'http://{host}/index_custom.rdf',
    format: 'rss',
    checks: { host: stabloHostRegex },
  },
  { key: 'podcast', main: 'https://{host}/index_custom.rdf', format: 'rss' },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const seesaaFeeds = defineFeedUrls('seesaa', feeds, { hosts })

export const seesaaPages = definePageUrls(pages, { hosts })

export const seesaa = definePlatform({
  hosts,
  feeds: seesaaFeeds,
  pages: seesaaPages,
})
