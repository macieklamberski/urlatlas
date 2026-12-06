import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['jugem.cc', 'jugem.jp'] }

// A theme category is `c` and digits, as `c1`.
const themeCategoryRegex = /^c\d+$/

const checks = { category: themeCategoryRegex, theme: digitsRegex }

// A custom domain is known only by its markers, so its feeds are built here but not claimed. An
// older template links the same feeds at /index.rdf and /atom.xml.
const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/?mode=rss',
    format: 'rdf',
    aliases: ['{scheme}://{host}/index.rdf'],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/?mode=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/atom.xml'],
  },
  // The portal answers https with a redirect to http, which the theme feed names as its own URL.
  { key: 'theme', main: 'http://jugem.jp/theme/{category}/{theme}/rss', format: 'rdf' },
])

// A portal theme page, /theme/c{n}/{id}, lists posts from many blogs under one theme. Any other
// host under the domains is a blog's, and the apex and `www` are the portal's. A blog on a custom
// domain is known only by its markers, so the last row reads it only on any host.
const pages = urlRows([
  { key: 'theme', main: 'http://jugem.jp/theme/{category}/{theme}{/tail*}' },
  // Every blog template loads its favicon or scripts from imaging.jugem.jp.
  { key: 'asset', main: '{scheme}://imaging.jugem.jp{/tail*}' },
  // A template loads the cookie script by the relative `./template/js/cookie.js`, which a blog
  // answers at its root with a redirect to imaging.jugem.jp, on a custom domain too.
  { key: 'asset', main: '{scheme}://{host}/template/js/cookie.js' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
  { key: 'portal', main: '{scheme}://jugem.jp{/tail*}', aliases: ['{scheme}://jugem.cc{/tail*}'] },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const jugem = definePlatform({
  hosts,
  feeds: defineFeedUrls('jugem', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
})
