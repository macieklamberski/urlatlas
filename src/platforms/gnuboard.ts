import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A board is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/bbs/rss.php?bo_table={board}' },
])

// A board page names its board in `bo_table`. A Gnuboard 5 short URL, as `/{board}/{post}`, names
// it nowhere, so any other page is read under the install root the page gives.
const pages = pageRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/bbs/board.php?bo_table={board}' },
  { key: 'boardScript', main: '{scheme}://{host}{/base*}/bbs/board.php' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const gnuboardFeeds = defineFeedUrls('gnuboard', feeds)

export const gnuboardPages = definePageUrls(pages)

export const gnuboard = definePlatform({
  feeds: gnuboardFeeds,
  pages: gnuboardPages,
})
