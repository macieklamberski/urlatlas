import { forumPathRegex, hosts } from '../pages/xenforo.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The board feed writes `-` where a forum's writes its path. Another list, as
// `/resources/categories/tools.3/index.rss`, sits on a route of its own.
const checks = { route: /^(?:forums|f)$/, forumPath: forumPathRegex }

// A board on a domain of its own is known only by its markup, which a feed URL does not carry, so
// its feeds are built under the board root and never claimed. A forum page names the route of the
// board feed, and a board page does not, so it gets both routes in turn.
const feeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/{route}/{forumPath}/index.rss' },
  { key: 'site', main: '{scheme}://{host}{/base*}/{route}/-/index.rss' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/forums/-/index.rss',
    aliases: ['{scheme}://{host}{/base*}/f/-/index.rss'],
  },
])

export const xenforo = defineFeedUrls('xenforo', feeds, { hosts, checks, isFallThrough: true })
