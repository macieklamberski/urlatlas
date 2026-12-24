import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const checks = {
  forumId: digitsRegex,
  topicId: digitsRegex,
  postId: digitsRegex,
  userId: digitsRegex,
}

// A post link, `viewtopic.php?p={postId}`, is a topic page whose URL names no topic. The board rows
// read every other page: the board directory itself, a script in it with its path info, and a
// rewritten HTML page. The feed of a forum or a topic reads as that page, from `feed.php` on
// phpBB 3 and from `rss.php` on phpBB 2.
const pages = urlRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?f={forumId}&t={topicId}' },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/viewtopic.php?t={topicId}',
    aliases: [
      '{scheme}://{host}{/base*}/feed.php?t={topicId}',
      '{scheme}://{host}{/base*}/rss.php?t={topicId}',
    ],
  },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?f={forumId}&p={postId}' },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/viewtopic.php?p={postId}',
    aliases: ['{scheme}://{host}{/base*}/rss.php?p={postId}'],
  },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?f={forumId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php' },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/viewforum.php?f={forumId}',
    aliases: [
      '{scheme}://{host}{/base*}/feed.php?f={forumId}',
      '{scheme}://{host}{/base*}/rss.php?f={forumId}',
    ],
  },
  // A build writes the page it is given. A read tries the feed of the site first.
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?mode={mode}&u={userId}',
    isBuildOnly: true,
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}', isBuildOnly: true },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}',
    aliases: ['{scheme}://{host}{/base*}/feed.php', '{scheme}://{host}{/base*}/rss.php'],
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?mode={mode}&u={userId}',
    checks: { script: /^memberlist\.php$/i, mode: /^viewprofile$/i },
  },
  // `app.php` alone answers 404, so a build of a route under it writes the board.
  { key: 'board', main: '{scheme}://{host}{/base*}/app.php{/tail*}' },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: /^.+\.(?:php|html?)$/i },
  },
])

export const phpbb = definePageUrls(pages, { checks, lenient: { textCase: true } })

export const phpbbLegacy = definePageUrls(pages, { checks, lenient: { textCase: true } })
