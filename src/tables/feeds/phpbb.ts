import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/phpbb.js'

// A board is known only by its markup and cookies, so its feeds are built in the board's folder and
// claimed on no host. Each board-wide feed is an administrator toggle, so a board serves any subset
// of them. A phpBB 3.2 or later board redirects `feed.php` to the same feed under `app.php/feed`.
// An older one has no such route, so the script is a value no build gives and the alias only reads.
const feeds = feedRows([
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/feed.php?t={topicId}',
    aliases: ['{scheme}://{host}{/base*}/{app}/feed/topic/{topicId}'],
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/feed.php?f={forumId}',
    aliases: ['{scheme}://{host}{/base*}/{app}/feed/forum/{forumId}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/feed.php',
    aliases: ['{scheme}://{host}{/base*}/{app}/feed'],
  },
  {
    key: 'news',
    main: '{scheme}://{host}{/base*}/feed.php?mode=news',
    aliases: ['{scheme}://{host}{/base*}/{app}/feed/news'],
  },
  {
    key: 'new-topics',
    main: '{scheme}://{host}{/base*}/feed.php?mode=topics',
    aliases: ['{scheme}://{host}{/base*}/{app}/feed/topics'],
  },
  {
    key: 'active-topics',
    main: '{scheme}://{host}{/base*}/feed.php?mode=topics_active',
    aliases: ['{scheme}://{host}{/base*}/{app}/feed/topics_active'],
  },
  {
    key: 'forums',
    main: '{scheme}://{host}{/base*}/feed.php?mode=forums',
    aliases: ['{scheme}://{host}{/base*}/{app}/feed/forums'],
  },
])

// phpBB 2 has no feed of its own, and its boards serve one from the `rss.php` of a common mod. A
// post id gives the feed of the topic the post is in. A forum feed keeps the `t=1` of
// RSS Feed 2.2.4, another mod.
const legacyFeeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/rss.php?f={forumId}&t={flag}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/rss.php?f={forumId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/rss.php?t={topicId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/rss.php?p={postId}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/rss.php' },
])

export const phpbb = defineFeedUrls('phpbb', feeds, { checks: { ...checks, app: /^app\.php$/ } })

export const phpbbLegacy = defineFeedUrls('phpbb', legacyFeeds, { checks })
