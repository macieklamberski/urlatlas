import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A board is self-hosted on any domain, so the table only builds its feed.
const feeds = [{ key: 'board', main: '{root}/bbs/rss.php?bo_table={board}' }] as const

const pages = [] as const

export const gnuboard = {
  feeds: defineFeedUrls('gnuboard', feeds),
  pages: defineUrls(pages),
} satisfies Platform
