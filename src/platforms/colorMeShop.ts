import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['shop-pro.jp'] }

// A numbered image or access-log host, such as img15 and acclog001, is no shop.
const numberedHostRegex = /^(?:acclog|img)\d+\.shop-pro\.jp$/

const isShopHost = (host: string): boolean => {
  return !numberedHostRegex.test(host)
}

// A shop on its own domain is known only by its cookie, so its feeds are built but not claimed.
const feeds = defineFeedUrls(
  'color-me-shop',
  [
    { key: 'products', main: '{scheme}://{host}/?mode=rss', format: 'rdf' },
    { key: 'products', main: '{scheme}://{host}/?mode=atom', format: 'atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { host: isShopHost },
  },
)

export const colorMeShop = {
  hosts,
  feeds,
} satisfies Platform
