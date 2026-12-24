import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/colorMeShop.js'

// A shop on its own domain is known only by its cookie, so its feeds are built but not claimed.
const feeds = feedRows([
  { key: 'products', main: '{scheme}://{host}/?mode=rss', format: 'rdf' },
  { key: 'products', main: '{scheme}://{host}/?mode=atom', format: 'atom' },
])

export const colorMeShop = defineFeedUrls('color-me-shop', feeds, {
  hosts,
  checks,
  lenient: { tenantWww: true },
})
