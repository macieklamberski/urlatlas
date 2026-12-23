import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, htmlFileRegex, phpFileRegex } from '../utils/urls.js'

export const checks = { boardId: digitsRegex }

// A page sits in the install's folder, the base, beside its script, except the archiver, which
// sits in an `archiver` folder inside it. A board page names the board in a `fid` parameter, in a
// rewritten `forum-{id}-{page}` segment, or on the archiver in the path or in the name of a flag.
// Every other page reads as the site.
const pages = urlRows([
  // `forum.php` opens a board only with its `mod`.
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?mod={mod}&fid={boardId}',
    checks: { mod: /^forumdisplay$/i },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}?fid={boardId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/?fid={boardId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/forum-{boardId}-{rest}{/tail*}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/fid-{boardId}.html' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/?fid-{boardId}.html' },
  { key: 'site', main: '{scheme}://{host}{/base*}/archiver{/tail*}' },
  // The script is a PHP file. A rewritten page, as `thread-5-1-1.html`, sits in the install's
  // folder and names no script, and a bare folder, as `/forum`, is the install itself.
  // A thread page names its thread in `tid`.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}?mod={mod}&tid={threadId}',
    checks: { script: phpFileRegex, mod: /^viewthread$/i, threadId: digitsRegex },
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}?tid={threadId}',
    checks: { script: phpFileRegex, threadId: digitsRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/{script}', checks: { script: phpFileRegex } },
  { key: 'site', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
  { key: 'site', main: '{scheme}://{host}{/base*}/' },
])

export const discuz = definePageUrls(pages, { checks, lenient: { textCase: true } })

export const discuzLegacy = definePageUrls(pages, {
  checks,
  lenient: { textCase: true },
})
