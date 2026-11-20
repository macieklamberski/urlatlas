import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['shop-pro.jp'] }

// A shop on its own domain is known only by its cookie, so its feeds are built but not claimed.
const feeds = defineFeedUrls(
  'color-me-shop',
  [
    { key: 'products', main: '{scheme}://{host}/?mode=rss', format: 'rdf' },
    { key: 'products', main: '{scheme}://{host}/?mode=atom', format: 'atom' },
  ],
  { hosts: { tenants: hosts.tenants } },
)

export const colorMeShop = {
  hosts,
  feeds,
} satisfies Platform
