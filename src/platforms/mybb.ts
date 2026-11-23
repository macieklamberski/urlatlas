import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// MyBB is self-hosted and known only by its page marker, so nothing in a feed URL names it and the
// table only builds, under the board URL the page names.
const feeds = feedRows([
  { key: 'forum', main: '{root}/syndication.php?fid={forumId}', format: 'rss' },
  { key: 'forum', main: '{root}/syndication.php?type=atom1.0&fid={forumId}', format: 'atom' },
  { key: 'threads', main: '{root}/syndication.php', format: 'rss' },
  { key: 'threads', main: '{root}/syndication.php?type=atom1.0', format: 'atom' },
])

const pages = pageRows([])

export const mybb = {
  feeds: defineFeedUrls('mybb', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
