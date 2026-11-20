import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['paragraph.com', 'www.paragraph.com'] }

// A blog page links `/@{username}/rss.xml`, and `/feed` and `/rss` answer 308 to it. The
// api.paragraph.com feed holds the same posts under other guids, and `/api/blogs/rss/` answers 308
// to the linked feed.
const feeds = defineFeedUrls('paragraph', [
  {
    key: 'blog',
    main: 'https://paragraph.com/@{username}/rss.xml',
    aliases: [
      'https://paragraph.com/@{username}/feed',
      'https://paragraph.com/@{username}/rss',
      'https://paragraph.com/api/blogs/rss/@{username}',
    ],
  },
  { key: 'blog', main: 'https://api.paragraph.com/blogs/rss/@{username}' },
])

export const paragraph = {
  hosts,
  feeds,
} satisfies Platform
