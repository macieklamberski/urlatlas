import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A thread page adds the id of a message, or a page number, behind a comma.
const pages = urlRows([
  {
    key: 'thread',
    main: '{scheme}://{host}{/base*}/read.php?{forumId},{threadId}',
    aliases: ['{scheme}://{host}{/base*}/read.php?{forumId},{threadId},{messageId}'],
  },
  { key: 'forum', main: '{scheme}://{host}{/base*}/list.php?{forumId}' },
  {
    key: 'home',
    main: '{scheme}://{host}{/base*}/index.php',
    aliases: ['{scheme}://{host}{/base*}{/tail*}'],
  },
])

export const phorum = definePageUrls(pages, {
  checks: { forumId: digitsRegex, threadId: digitsRegex },
  lenient: { textCase: true },
})
