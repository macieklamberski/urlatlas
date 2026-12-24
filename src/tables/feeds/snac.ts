import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An instance of any domain is known only by its marker, so its feed is built here but not
// claimed. The base holds the folder the instance is mounted under.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}{/base*}/{user}.rss' }])

export const snac = defineFeedUrls('snac', feeds)
