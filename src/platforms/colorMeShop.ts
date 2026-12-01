import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['shop-pro.jp'] }

// A numbered image or access-log host, such as img15 and acclog001, is no shop.
const numberedHostRegex = /^(?:acclog|img)\d+\.shop-pro\.jp$/

const isShopHost = (host: string): boolean => {
  return !numberedHostRegex.test(host)
}

const checks = { host: isShopHost }

// A shop on its own domain is known only by its cookie, so its feeds are built but not claimed.
const feeds = feedRows([
  { key: 'products', main: '{scheme}://{host}/?mode=rss', format: 'rdf' },
  { key: 'products', main: '{scheme}://{host}/?mode=atom', format: 'atom' },
])

const pages = pageRows([{ key: 'shop', main: '{scheme}://{host}{/tail*}' }])

export const colorMeShopFeeds = defineFeedUrls('color-me-shop', feeds, { hosts, checks })

export const colorMeShopPages = definePageUrls(pages, { hosts, checks })

export const colorMeShop = definePlatform({
  hosts,
  feeds: colorMeShopFeeds,
  pages: colorMeShopPages,
})
