import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A forum path is its slug and its numeric id, as `general.2`.
const forumPathRegex = /^.+\.\d+$/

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

// XF2 serves a forum at `/f/{slug.id}` or, on the default route, `/forums/{slug.id}`, under the
// path the board is mounted under, as `/community`. The route is the row's variant.
const pages = pageRows([
  {
    key: 'forum',
    variant: 'forums',
    main: '{scheme}://{host}{/base*}/forums/{forumPath}{/tail*}',
    checks: { forumPath: forumPathRegex },
  },
  {
    key: 'forum',
    variant: 'f',
    main: '{scheme}://{host}{/base*}/f/{forumPath}{/tail*}',
    checks: { forumPath: forumPathRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const xenforoFeeds = defineFeedUrls('xenforo', feeds)

export const xenforoPages = definePageUrls(pages)

export const xenforo = definePlatform({
  feeds: xenforoFeeds,
  pages: xenforoPages,
})
