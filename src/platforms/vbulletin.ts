import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// `vbulletinLegacy` serves vBulletin 3 and 4 on `external.php`, `vbulletin` vBulletin 5 and later
// on `external`, each with its own spelling of the type. A forum on any host is known only by its
// scripts or cookies, so the feeds are built under the forum root and never claimed.
const vbulletin4Feeds = defineFeedUrls('vbulletin', [
  { key: 'forum', main: '{root}/external.php?type=RSS2&forumids={forumId}' },
  { key: 'site', main: '{root}/external.php?type=RSS2' },
])
const vbulletin5Feeds = defineFeedUrls('vbulletin', [
  { key: 'forum', main: '{root}/external?type=rss2&nodeid={forumId}' },
  { key: 'site', main: '{root}/external?type=rss2' },
])

export const vbulletin = {
  feeds: vbulletin5Feeds,
} satisfies Platform

export const vbulletinLegacy = {
  feeds: vbulletin4Feeds,
} satisfies Platform
