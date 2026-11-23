import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { forumId: digitsRegex, topicId: digitsRegex }

// A board is known only by its markup and cookies, so its feeds are built under the board root and
// claimed on no host. Each board-wide feed is an administrator toggle, so a board serves any subset
// of them.
const feeds = feedRows([
  { key: 'topic', main: '{root}/feed.php?t={topicId}' },
  { key: 'forum', main: '{root}/feed.php?f={forumId}' },
  { key: 'site', main: '{root}/feed.php' },
  { key: 'news', main: '{root}/feed.php?mode=news' },
  { key: 'new-topics', main: '{root}/feed.php?mode=topics' },
  { key: 'active-topics', main: '{root}/feed.php?mode=topics_active' },
  { key: 'forums', main: '{root}/feed.php?mode=forums' },
])

// A post link, `viewtopic.php?p={postId}`, is a topic page whose URL names no topic. The board rows
// read every other page: the board directory itself, a script in it with its path info, and a
// rewritten HTML page.
const pages = pageRows([
  { key: 'topic', main: '{root}/viewtopic.php?f={forumId}&t={topicId}' },
  { key: 'topic', main: '{root}/viewtopic.php?t={topicId}' },
  { key: 'topic', main: '{root}/viewtopic.php?f={forumId}' },
  { key: 'topic', main: '{root}/viewtopic.php' },
  { key: 'forum', main: '{root}/viewforum.php?f={forumId}' },
  { key: 'board', main: '{root}' },
  { key: 'board', main: '{root}/{script}/{*}', checks: { script: /^.+\.(?:php|html?)$/i } },
])

export const phpbb = {
  feeds: defineFeedUrls('phpbb', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
