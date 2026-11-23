import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A board is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([{ key: 'board', main: '{root}/bbs/rss.php?bo_table={board}' }])

const pages = pageRows([])

export const gnuboard = {
  feeds: defineFeedUrls('gnuboard', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
