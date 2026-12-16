import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['shop-pro.jp'] }

// A numbered image or access-log host, such as img15 and acclog001, is no shop.
const numberedHostRegex = /^(?:acclog|img)\d+\.shop-pro\.jp$/

const isShopHost = (host: string): boolean => {
  return !numberedHostRegex.test(host)
}

export const checks = { host: isShopHost }

const pages = urlRows([{ key: 'shop', main: '{scheme}://{host}{/tail*}' }])

export const colorMeShop = definePageUrls(pages, { hosts, checks })
