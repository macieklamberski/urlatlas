import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['shop-pro.jp'] }

// A numbered image or access-log host, such as img15 and acclog001, is no shop.
const numberedHostRegex = /^(?:acclog|img)\d+\.shop-pro\.jp$/

const isShopHost = (host: string): boolean => {
  return !numberedHostRegex.test(host)
}

export const checks = {
  host: isShopHost,
  productId: digitsRegex,
  mode: /^cate$/i,
  categoryId: digitsRegex,
  subcategoryId: digitsRegex,
  groupId: digitsRegex,
}

// Every page of a shop sits at its root, and the query names the product, the category or
// the group.
const pages = urlRows([
  { key: 'shop', main: '{scheme}://{host}{/tail*}?pid={productId}' },
  {
    key: 'shop',
    main: '{scheme}://{host}{/tail*}?mode={mode}&cbid={categoryId}&csid={subcategoryId}',
  },
  { key: 'shop', main: '{scheme}://{host}{/tail*}?mode={mode}&cbid={categoryId}' },
  {
    key: 'shop',
    main: '{scheme}://{host}{/tail*}?mode={groupMode}&gid={groupId}',
    checks: { groupMode: /^grp$/i },
  },
  { key: 'shop', main: '{scheme}://{host}{/tail*}' },
])

export const colorMeShop = definePageUrls(pages, { hosts, checks })
