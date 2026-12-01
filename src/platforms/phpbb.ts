import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { forumId: digitsRegex, topicId: digitsRegex }

// A board is known only by its markup and cookies, so its feeds are built in the board's folder and
// claimed on no host. Each board-wide feed is an administrator toggle, so a board serves any subset
// of them.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/feed.php?t={topicId}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/feed.php?f={forumId}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/feed.php' },
  { key: 'news', main: '{scheme}://{host}{/base*}/feed.php?mode=news' },
  { key: 'new-topics', main: '{scheme}://{host}{/base*}/feed.php?mode=topics' },
  { key: 'active-topics', main: '{scheme}://{host}{/base*}/feed.php?mode=topics_active' },
  { key: 'forums', main: '{scheme}://{host}{/base*}/feed.php?mode=forums' },
])

// A post link, `viewtopic.php?p={postId}`, is a topic page whose URL names no topic. The board rows
// read every other page: the board directory itself, a script in it with its path info, and a
// rewritten HTML page.
const pages = pageRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?f={forumId}&t={topicId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?t={topicId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?f={forumId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/viewforum.php?f={forumId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}' },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: /^.+\.(?:php|html?)$/i },
  },
])

export const phpbbFeeds = defineFeedUrls('phpbb', feeds, { checks })

export const phpbbPages = definePageUrls(pages, { checks })

export const phpbb = definePlatform({
  feeds: phpbbFeeds,
  pages: phpbbPages,
})
