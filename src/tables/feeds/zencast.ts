import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://media.zencast.fm/{slug}/rss' }])

export const zencast = defineFeedUrls('zencast', feeds, {
  lenient: { trailingSlash: true, valueCase: ['slug'] },
})
