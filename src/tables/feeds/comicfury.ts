import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/comicfury.js'

// Every comic answers on thecomicseries.com, whichever of the domains it picked.
const feeds = feedRows([
  { key: 'comic', main: '{scheme}://{comic}.thecomicseries.com/rss' },
  { key: 'comic', main: '{scheme}://{host}/rss' },
  { key: 'reader', main: '{scheme}://comicfury.com/read/{comic}/rss' },
])

export const comicfury = defineFeedUrls('comicfury', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { tenantWww: true, trailingSlash: true },
})
