import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['bigcartel.com'] }

// The apex, `www` and a nested host such as my.bigcartel.com run Big Cartel itself.
const pageHosts = { exact: [/^(?:[a-z0-9-]+\.)*bigcartel\.com$/], tenants: hosts.tenants }

// A store on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([
  { key: 'products', main: '{scheme}://{host}/products.rss' },
  { key: 'products', main: '{scheme}://{host}/products.xml' },
])

const pages = pageRows([
  { key: 'store', main: '{scheme}://{store}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const bigCartel = {
  hosts,
  feeds: defineFeedUrls('big-cartel', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts: pageHosts }),
} satisfies Platform
