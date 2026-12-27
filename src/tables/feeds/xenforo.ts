import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/xenforo.js'

// A board on a domain of its own is known only by its markup, which a feed URL does not carry, so
// its feeds are built under the board root and never claimed. A forum page names the route of the
// board feed, and a board page does not, so it gets both routes in turn. The board feed writes `-`
// where a forum's writes its path, so its rows come first.
const feeds = feedRows([
  { key: 'site', main: '{scheme}://{host}{/base*}/{route}/-/index.rss' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/forums/-/index.rss',
    aliases: ['{scheme}://{host}{/base*}/f/-/index.rss'],
  },
  { key: 'forum', main: '{scheme}://{host}{/base*}/{route}/{forumPath}/index.rss' },
])

export const xenforo = defineFeedUrls('xenforo', feeds, { hosts })
