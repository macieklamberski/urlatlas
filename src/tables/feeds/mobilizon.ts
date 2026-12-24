import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Mobilizon is self-hosted and known only by its page marker, so nothing in a feed URL names it
// and the table only builds.
const feeds = feedRows([
  { key: 'group', main: '{scheme}://{host}/@{group}/feed/atom' },
  { key: 'instance', main: '{scheme}://{host}/feed/instance/atom' },
])

export const mobilizon = defineFeedUrls('mobilizon', feeds)
