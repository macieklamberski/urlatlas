import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/instatus.js'

// A status page on its own domain is known only by its markers, so its feeds are built here but
// not claimed. A translation's feeds serve the same items as the bare ones.
const feeds = feedRows([
  {
    key: 'history',
    main: '{scheme}://{host}/history.rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/{language}/history.rss'],
  },
  {
    key: 'history',
    main: '{scheme}://{host}/history.atom',
    format: 'atom',
    aliases: ['{scheme}://{host}/{language}/history.atom'],
  },
])

export const instatus = defineFeedUrls('instatus', feeds, {
  hosts,
  checks,
  lenient: { tenantWww: true },
})
