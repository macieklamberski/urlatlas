import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['bigcartel.com'] }

// A store on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = defineFeedUrls(
  'big-cartel',
  [
    { key: 'products', main: '{scheme}://{host}/products.rss' },
    { key: 'products', main: '{scheme}://{host}/products.xml' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const bigCartel = {
  hosts,
  feeds,
} satisfies Platform
