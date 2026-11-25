import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// `vbulletinLegacy` serves vBulletin 3 and 4 on `external.php`, `vbulletin` vBulletin 5 and later
// on `external`, each with its own spelling of the type. A forum on any host is known only by its
// scripts or cookies, so the feeds are built under the forum root and never claimed.
const feeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/external?type=rss2&nodeid={forumId}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/external?type=rss2' },
])

const legacyFeeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/external.php?type=RSS2&forumids={forumId}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/external.php?type=RSS2' },
])

const pages = pageRows([])

export const vbulletin = {
  feeds: defineFeedUrls('vbulletin', feeds),
  pages: definePageUrls(pages),
} satisfies Platform

export const vbulletinLegacy = {
  feeds: defineFeedUrls('vbulletin', legacyFeeds),
  pages: definePageUrls(pages),
} satisfies Platform
