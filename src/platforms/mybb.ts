import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A board script or a rewritten page is a file, named with a dot.
const fileRegex = /^.+\..+$/

const checks = { threadId: digitsRegex, page: digitsRegex }

// MyBB is self-hosted and known only by its page marker, so nothing in a feed URL names it and the
// table only builds, under the board URL the page names.
const feeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/syndication.php?fid={forumId}', format: 'rss' },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/syndication.php?type=atom1.0&fid={forumId}',
    format: 'atom',
  },
  { key: 'threads', main: '{scheme}://{host}{/base*}/syndication.php', format: 'rss' },
  {
    key: 'threads',
    main: '{scheme}://{host}{/base*}/syndication.php?type=atom1.0',
    format: 'atom',
  },
])

// Every MyBB script sits in the board's folder, so a page's directory is the folder. A forum page
// names its forum in `fid` or in its search engine friendly name. A thread page names no forum,
// and its breadcrumb links it.
const pages = pageRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/forumdisplay.php?fid={forumId}',
    checks: { forumId: digitsRegex },
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/forum-{forumId}.html',
    checks: { forumId: digitsRegex },
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/forum-{forumId}-page-{page}.html',
    checks: { forumId: digitsRegex },
  },
  { key: 'thread', main: '{scheme}://{host}{/base*}/showthread.php' },
  { key: 'thread', main: '{scheme}://{host}{/base*}/thread-{threadId}.html' },
  { key: 'thread', main: '{scheme}://{host}{/base*}/thread-{threadId}-{route}-{page}.html' },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}', checks: { script: fileRegex } },
  { key: 'board', main: '{scheme}://{host}{/base*}' },
])

export const mybbFeeds = defineFeedUrls('mybb', feeds, { checks })

export const mybbPages = definePageUrls(pages, { checks })

export const mybb = definePlatform({
  feeds: mybbFeeds,
  pages: mybbPages,
})
