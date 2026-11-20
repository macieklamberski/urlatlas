import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['cppblog.com', 'www.cppblog.com'] }

// The https certificate has expired, and every page links its feeds at this origin, the apex too.
const feeds = defineFeedUrls('cppblog', [
  {
    key: 'category',
    main: 'http://www.cppblog.com/{username}/category/{categoryId}.html/rss',
  },
  {
    key: 'favorites',
    main: 'http://www.cppblog.com/{username}/favorite/{favoriteId}.html/rss',
  },
  { key: 'posts', main: 'http://www.cppblog.com/{username}/rss.aspx' },
  { key: 'comments', main: 'http://www.cppblog.com/{username}/CommentsRSS.aspx' },
])

export const cppblog = {
  hosts,
  feeds,
} satisfies Platform
