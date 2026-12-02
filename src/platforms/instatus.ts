import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['instatus.com'] }

const checks = { language: isLocale }

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed. A translation's feeds serve the same items as the bare ones.
const feeds = feedRows([
  {
    key: 'history',
    main: '{scheme}://{host}/history.rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/{language}/history.rss'],
  },
  {
    key: 'history',
    main: '{scheme}://{host}/history.atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/{language}/history.atom'],
  },
])

// The apex and `www` are Instatus's own site.
const pages = pageRows([
  { key: 'status', main: '{scheme}://{host}{/tail*}' },
  { key: 'platform', main: '{scheme}://instatus.com{/tail*}' },
])

export const instatus = definePlatform({
  hosts,
  feeds: defineFeedUrls('instatus', feeds, {
    hosts,
    checks,
    lenient: { tenantWww: true },
  }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { tenantWww: true },
  }),
})
