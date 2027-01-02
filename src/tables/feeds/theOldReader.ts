import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The items a user shared.
const feeds = feedRows([
  { key: 'profile', main: '{scheme}://theoldreader.com/profile/{userId}.rss' },
])

export const theOldReader = defineFeedUrls('the-old-reader', feeds, {
  lenient: { trailingSlash: true },
})
