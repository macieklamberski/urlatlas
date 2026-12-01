import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['ocnk.net'] }

const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

// A shop on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'products', main: '{scheme}://{host}/rss/rss.php', format: 'rdf' }])

// A shop sits on a tenant host or on its own domain. Any other host of ocnk.net is the platform's
// own.
const pages = pageRows([
  { key: 'shop', main: '{scheme}://{shop}.{domain}{/tail*}' },
  // Every shop template loads the cart script from its `/res/{template}/js/` folder, on its own
  // domain too: `ocnk.js` in the PC templates, `pack/ocnk-min.js` in the responsive ones.
  { key: 'asset', main: '{scheme}://{host}/res/{template}/js/ocnk.js' },
  { key: 'asset', main: '{scheme}://{host}/res/{template}/js/pack/ocnk-min.js' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const ocnkFeeds = defineFeedUrls('ocnk', feeds, { hosts })

export const ocnkPages = definePageUrls(pages, { hosts: pageHosts })

export const ocnk = definePlatform({
  hosts,
  feeds: ocnkFeeds,
  pages: ocnkPages,
})
