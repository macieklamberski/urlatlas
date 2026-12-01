import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['bigcartel.com'] }

// The apex, `www` and a nested host such as my.bigcartel.com run Big Cartel itself.
const pageHosts = { subdomain: hosts.tenant, tenant: hosts.tenant }

const checks = { theme: digitsRegex, version: digitsRegex }

// A store on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([
  { key: 'products', main: '{scheme}://{host}/products.rss' },
  { key: 'products', main: '{scheme}://{host}/products.xml' },
])

const pages = pageRows([
  { key: 'store', main: '{scheme}://{store}.{domain}{/tail*}' },
  // Every store loads its theme's stylesheet from this path, on its own domain too.
  { key: 'asset', main: '{scheme}://{host}/theme_stylesheets/{theme}/{version}/theme.css' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const bigCartelFeeds = defineFeedUrls('big-cartel', feeds, { hosts })

export const bigCartelPages = definePageUrls(pages, { hosts: pageHosts, checks })

export const bigCartel = definePlatform({
  hosts,
  feeds: bigCartelFeeds,
  pages: bigCartelPages,
})
