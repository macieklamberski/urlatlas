import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['ocnk.net'] }

const pageHosts = { exact: [/^(?:[a-z0-9-]+\.)*ocnk\.net$/], tenants: hosts.tenants }

// A shop on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'products', main: '{scheme}://{host}/rss/rss.php', format: 'rdf' }])

// A shop sits on a tenant host or on its own domain. Any other host of ocnk.net is the platform's
// own.
const pages = pageRows([
  { key: 'shop', main: '{scheme}://{shop}.{domain}{/tail*}' },
  { key: 'platform', main: '{scheme}://{host}{/tail*}' },
])

export const ocnk = {
  hosts,
  feeds: defineFeedUrls('ocnk', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts: pageHosts }),
} satisfies Platform
