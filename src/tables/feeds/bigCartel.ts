import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bigCartel.js'

// A store on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([
  { key: 'products', main: '{scheme}://{host}/products.rss' },
  { key: 'products', main: '{scheme}://{host}/products.xml' },
])

export const bigCartel = defineFeedUrls('big-cartel', feeds, {
  hosts,
  lenient: { tenantWww: true },
})
