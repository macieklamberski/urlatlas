import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A board on any host is known only by its markup, which a feed URL does not carry, so the feeds
// are built under the board root and never claimed. A forum page names the route of the board
// feed, and a board page does not, so it gets both routes in turn.
const feeds = feedRows([
  { key: 'forum', main: '{root}/{route}/{forumPath}/index.rss' },
  { key: 'site', main: '{root}/{route}/-/index.rss' },
  { key: 'site', main: '{root}/forums/-/index.rss', aliases: ['{root}/f/-/index.rss'] },
])

const pages = pageRows([])

export const xenforo = {
  feeds: defineFeedUrls('xenforo', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
