import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A board is self-hosted on any domain, so the table only builds its feed.
const feeds = defineFeedUrls('gnuboard', [
  { key: 'board', main: '{root}/bbs/rss.php?bo_table={board}' },
])

export const gnuboard = {
  feeds,
} satisfies Platform
