import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['statuspage.io'] }

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed.
const feeds = defineFeedUrls(
  'statuspage',
  [
    { key: 'history', main: '{scheme}://{host}/history.rss', format: 'rss' },
    { key: 'history', main: '{scheme}://{host}/history.atom', format: 'atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const statuspage = {
  hosts,
  feeds,
} satisfies Platform
