import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A board runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. `discuz` serves Discuz! X, and `discuzLegacy` Discuz! 7 and older, which serve the
// same feeds from `rss.php`.
const feeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/forum.php?mod=rss&fid={boardId}&auth=0' },
  { key: 'site', main: '{scheme}://{host}{/base*}/forum.php?mod=rss' },
])

const legacyFeeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/rss.php?fid={boardId}&auth=0' },
  { key: 'site', main: '{scheme}://{host}{/base*}/rss.php?auth=0' },
])

const pages = pageRows([])

export const discuz = {
  feeds: defineFeedUrls('discuz', feeds),
  pages: definePageUrls(pages),
} satisfies Platform

export const discuzLegacy = {
  feeds: defineFeedUrls('discuz', legacyFeeds),
  pages: definePageUrls(pages),
} satisfies Platform
