import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, htmlFileRegex, phpFileRegex } from '../utils/urls.js'

const checks = { forumId: digitsRegex, version: digitsRegex }

// A friendly URL names a forum as `?{id}-{title}` or `?{id}`, a plain one as `?f={id}`. vBulletin 4
// prints `clientscript/vbulletin-core.js` under the forum root, and vBulletin 5 and 6 print
// `js/header-rollup.js` there. A page without either names the root by its directory.
const pages = urlRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?f={forumId}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?{forumId}-{title}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?{forumId}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/clientscript/vbulletin-core.js' },
  { key: 'rollup', main: '{scheme}://{host}{/base*}/js/header-rollup.js' },
  { key: 'rollup', main: '{scheme}://{host}{/base*}/js/header-rollup-{version}.js' },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'script', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
  { key: 'script', main: '{scheme}://{host}{/base*}/' },
])

export const vbulletin = definePageUrls(pages, { checks, lenient: { textCase: true } })

export const vbulletinLegacy = definePageUrls(pages, { checks, lenient: { textCase: true } })
