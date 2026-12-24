import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([
  { key: 'page', main: '{scheme}://{host}/rss/{pageId}/{slug}.html', format: 'rss' },
])

export const skycms = defineFeedUrls('skycms', feeds)
