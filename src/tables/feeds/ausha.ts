import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://feed.ausha.co/{feedId}' }])

export const ausha = defineFeedUrls('ausha', feeds)
