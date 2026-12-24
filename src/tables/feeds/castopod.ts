import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An install runs on its own domain, in the folder its stylesheet names, and is known only by its
// marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'podcast', main: '{scheme}://{host}{/base*}/@{handle}/feed.xml' }])

export const castopod = defineFeedUrls('castopod', feeds)
