import { checks } from '../pages/cppblog.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The https certificate has expired, and every page links its feeds on http at this host, the apex
// too. A rewrite keeps the scheme it is given, since it never writes https down to http.
const feeds = feedRows([
  // A build writes http whatever the page's scheme, since https fails TLS.
  {
    key: 'category',
    main: 'http://www.cppblog.com/{username}/category/{categoryId}.html/rss',
    isBuildOnly: true,
  },
  {
    key: 'favorites',
    main: 'http://www.cppblog.com/{username}/favorite/{favoriteId}.html/rss',
    isBuildOnly: true,
  },
  { key: 'posts', main: 'http://www.cppblog.com/{username}/rss.aspx', isBuildOnly: true },
  {
    key: 'comments',
    main: 'http://www.cppblog.com/{username}/CommentsRSS.aspx',
    isBuildOnly: true,
  },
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

export const cppblog = defineFeedUrls('cppblog', feeds, { checks, lenient: { textCase: true } })
