import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'docket', main: '{scheme}://www.courtlistener.com/docket/{docketId}/feed/' },
  { key: 'opinions', main: '{scheme}://www.courtlistener.com/feed/court/{court}/' },
  { key: 'podcast', main: '{scheme}://www.courtlistener.com/podcast/court/{court}/' },
])

export const courtlistener = defineFeedUrls('courtlistener', feeds, {
  lenient: { trailingSlash: true },
})
