import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A board script or a rewritten page is a file, named with a dot.
const fileRegex = /^.+\..+$/

const checks = { threadId: digitsRegex, page: digitsRegex }

// MyBB is self-hosted and known only by its page marker, so nothing in a feed URL names it and the
// table only builds, under the board URL the page names.
const feeds = feedRows([
  { key: 'forum', main: '{root}/syndication.php?fid={forumId}', format: 'rss' },
  { key: 'forum', main: '{root}/syndication.php?type=atom1.0&fid={forumId}', format: 'atom' },
  { key: 'threads', main: '{root}/syndication.php', format: 'rss' },
  { key: 'threads', main: '{root}/syndication.php?type=atom1.0', format: 'atom' },
])

// Every MyBB script sits in the board root, so a page's directory is the root. A forum page names
// its forum in `fid` or in its search engine friendly name. A thread page names no forum, and its
// breadcrumb links it.
const pages = pageRows([
  {
    key: 'forum',
    main: '{root}/forumdisplay.php?fid={forumId}',
    checks: { forumId: digitsRegex },
  },
  { key: 'forum', main: '{root}/forum-{forumId}.html', checks: { forumId: digitsRegex } },
  {
    key: 'forum',
    main: '{root}/forum-{forumId}-page-{page}.html',
    checks: { forumId: digitsRegex },
  },
  { key: 'thread', main: '{root}/showthread.php' },
  { key: 'thread', main: '{root}/thread-{threadId}.html' },
  { key: 'thread', main: '{root}/thread-{threadId}-{route}-{page}.html' },
  { key: 'board', main: '{root}/{script}', checks: { script: fileRegex } },
  { key: 'board', main: '{root}' },
])

export const mybb = {
  feeds: defineFeedUrls('mybb', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
