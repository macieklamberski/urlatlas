import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['jugem.cc', 'jugem.jp'] }

// A theme category is `c` and digits, as `c1`. A theme id is digits.
const themeCategoryRegex = /^c\d+$/

// A custom domain is known only by its markers, so its feeds are built here but not claimed. An
// older template links the same feeds at /index.rdf and /atom.xml.
const feeds = defineFeedUrls(
  'jugem',
  [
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
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { category: themeCategoryRegex, theme: digitsRegex },
  },
)

export const jugem = {
  hosts,
  feeds,
} satisfies Platform
