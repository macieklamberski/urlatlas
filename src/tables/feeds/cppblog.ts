import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/cppblog.js'

// The https certificate has expired, and every page links its feeds on http at this host, the apex
// too.
const feeds = feedRows([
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

export const cppblog = defineFeedUrls('cppblog', feeds, {
  checks,
  lenient: { textCase: true },
})
