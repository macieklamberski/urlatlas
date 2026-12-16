import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { htmlFileRegex, phpFileRegex } from '../utils/urls.js'

// A board sits in a directory, which a page names with or without a script in it.
const pages = urlRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/viewforum.php?id={forumId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?id={topicId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}' },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const fluxbb = definePageUrls(pages, { lenient: { textCase: true } })
