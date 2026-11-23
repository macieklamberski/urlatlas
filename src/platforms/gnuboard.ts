import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A board is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([{ key: 'board', main: '{root}/bbs/rss.php?bo_table={board}' }])

// A board page names its board in `bo_table`. A Gnuboard 5 short URL, as `/{board}/{post}`, names
// it nowhere, so any other page is read under the install root the page gives.
const pages = pageRows([
  { key: 'board', main: '{root}/bbs/board.php?bo_table={board}' },
  { key: 'boardScript', main: '{root}/bbs/board.php' },
  { key: 'page', main: '{root}/{*}' },
])

export const gnuboard = {
  feeds: defineFeedUrls('gnuboard', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
