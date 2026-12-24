import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A board on any host is known only by its markup, which a feed URL does not carry, so the feeds
// are built under the board root and never claimed. A forum page names the route of the board
// feed, and a board page does not, so it gets both routes in turn.
const feeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/{route}/{forumPath}/index.rss' },
  { key: 'site', main: '{scheme}://{host}{/base*}/{route}/-/index.rss' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/forums/-/index.rss',
    aliases: ['{scheme}://{host}{/base*}/f/-/index.rss'],
  },
])

export const xenforo = defineFeedUrls('xenforo', feeds)
