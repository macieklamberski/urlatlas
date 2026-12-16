import { checks } from '../pages/phpbb.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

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

export const phpbb = defineFeedUrls('phpbb', feeds, { checks })
