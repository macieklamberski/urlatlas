import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A shop is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'news', main: '{scheme}://{host}{/base*}/hpgen/HPB/rss.xml' }])

export const shopserve = defineFeedUrls('shopserve', feeds)
