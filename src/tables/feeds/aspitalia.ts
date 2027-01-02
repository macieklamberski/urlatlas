import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The plain address, which the home page links, serves an empty feed.
const feeds = feedRows([
  { key: 'thread', main: '{scheme}://forum.aspitalia.com/forum/ws/rss.aspx?ThreadID={threadId}' },
  { key: 'forum', main: '{scheme}://forum.aspitalia.com/forum/ws/rss.aspx?ForumID={forumId}' },
])

export const aspitalia = defineFeedUrls('aspitalia', feeds, { lenient: { textCase: true } })
