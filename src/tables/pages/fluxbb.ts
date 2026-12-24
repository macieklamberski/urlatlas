import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, htmlFileRegex, phpFileRegex } from '../../utils/urls.js'

// A board sits in a directory, which a page names with or without a script in it. The feed of a
// forum or a topic reads as that page.
const pages = urlRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/viewforum.php?id={forumId}',
    aliases: ['{scheme}://{host}{/base*}/extern.php?fid={forumId}'],
    checks: { forumId: digitsRegex },
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/viewtopic.php?id={topicId}',
    aliases: ['{scheme}://{host}{/base*}/extern.php?tid={topicId}'],
  },
  // A build writes the page it is given. A read tries the feed of the site first.
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}?pid={postId}', isBuildOnly: true },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}?id={userId}', isBuildOnly: true },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}', isBuildOnly: true },
  { key: 'board', main: '{scheme}://{host}{/base*}/{page}', isBuildOnly: true },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}',
    aliases: ['{scheme}://{host}{/base*}/extern.php'],
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?pid={postId}',
    checks: { script: /^viewtopic\.php$/i, postId: digitsRegex },
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?id={userId}',
    checks: { script: /^profile\.php$/i, userId: digitsRegex },
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const fluxbb = definePageUrls(pages, { lenient: { textCase: true } })
