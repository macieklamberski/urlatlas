import { checks } from '../pages/cppblog.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The https certificate has expired, and every page links its feeds on http at this host, the apex
// too.
const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://www.cppblog.com/{username}/category/{categoryId}.html/rss',
  },
  {
    key: 'favorites',
    main: '{scheme}://www.cppblog.com/{username}/favorite/{favoriteId}.html/rss',
  },
  { key: 'posts', main: '{scheme}://www.cppblog.com/{username}/rss.aspx' },
  { key: 'comments', main: '{scheme}://www.cppblog.com/{username}/CommentsRSS.aspx' },
])

export const cppblog = defineFeedUrls('cppblog', feeds, {
  checks,
  defaults: { scheme: 'http' },
  lenient: { textCase: true },
})
