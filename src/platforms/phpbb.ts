import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A board is known only by its markup and cookies, so its feeds are built under the board root and
// claimed on no host. Each board-wide feed is an administrator toggle, so a board serves any subset
// of them.
const feeds = defineFeedUrls('phpbb', [
  { key: 'topic', main: '{root}/feed.php?t={topicId}' },
  { key: 'forum', main: '{root}/feed.php?f={forumId}' },
  { key: 'site', main: '{root}/feed.php' },
  { key: 'news', main: '{root}/feed.php?mode=news' },
  { key: 'new-topics', main: '{root}/feed.php?mode=topics' },
  { key: 'active-topics', main: '{root}/feed.php?mode=topics_active' },
  { key: 'forums', main: '{root}/feed.php?mode=forums' },
])

export const phpbb = {
  feeds,
} satisfies Platform
