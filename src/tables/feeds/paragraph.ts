import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A blog page links `/@{username}/rss.xml`, and `/feed` and `/rss` answer 308 to it. The
// api.paragraph.com feed holds the same posts under other guids, and `/api/blogs/rss/` answers 308
// to the linked feed.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://paragraph.com/@{username}/rss.xml',
    aliases: [
      '{scheme}://paragraph.com/@{username}/feed',
      '{scheme}://paragraph.com/@{username}/rss',
      '{scheme}://paragraph.com/api/blogs/rss/@{username}',
    ],
  },
  { key: 'blog', main: '{scheme}://api.paragraph.com/blogs/rss/@{username}' },
])

export const paragraph = defineFeedUrls('paragraph', feeds)
