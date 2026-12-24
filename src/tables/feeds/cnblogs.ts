import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/cnblogs.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://www.cnblogs.com/{username}/rss' },
  // The posts feed answers 302 to this spelling, under the blog's numeric id, which names no
  // username.
  { key: 'posts', main: '{scheme}://feed.cnblogs.com/blog/u/{blogId}/rss' },
])

export const cnblogs = defineFeedUrls('cnblogs', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
