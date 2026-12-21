import { checks, hosts } from '../pages/bubblelife.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A community's posts feed is its first library's feed, so a feed URL reads back as a library. A
// topic feed narrows a library to one topic. The news alert row goes before the library rows,
// whose `{id}` would read its suffixed id. The feed path and its parameter names are served in any
// letter case: `/RSS?C=` serves the bytes of `/rss?c=`.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'topic', main: '{scheme}://{host}/rss?c={id}&t={topic}' },
  { key: 'news-alerts', main: '{scheme}://{host}/rss?c={id},nofriends' },
  { key: 'library', main: '{scheme}://{host}/rss?c={id}' },
  { key: 'posts', main: '{scheme}://{host}/rss?c={id}' },
])

export const bubblelife = defineFeedUrls('bubblelife', feeds, {
  hosts,
  checks,
  lenient: { textCase: true },
})
