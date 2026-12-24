import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/statuspage.js'

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed.
const feeds = feedRows([
  { key: 'history', main: '{scheme}://{host}/history.rss', format: 'rss' },
  { key: 'history', main: '{scheme}://{host}/history.atom', format: 'atom' },
])

export const statuspage = defineFeedUrls('statuspage', feeds, {
  hosts,
  lenient: { tenantWww: true },
})
