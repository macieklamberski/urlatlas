import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { phpFileRegex } from '../../utils/urls.js'

// A path that ends in a script is a script page, which an open page row would read first under no
// folder.
const isPageTail = (value: string): boolean => {
  return !phpFileRegex.test(value)
}

// A page is named alone in the query, by a WikiName, as `?FrontPage`, or by text that starts
// outside ASCII.
const pageNameRegex = /^(?:\p{Lu}\p{Ll}+(?:\p{Lu}\p{Ll}+)+|\P{ASCII}[^=＝]*)$/u

// A wiki's script ends in `.php`, and its default stylesheet sits in a `skin/` directory under the
// wiki's root. PukiWiki 1.4 serves the default stylesheet as `pukiwiki.css.php`, 1.5 as
// `pukiwiki.css`, and a site that moves it out of `skin/` names no root with it. A script page
// reads its folder and its script, and a site's root is its script served from the directory.
const pages = urlRows([
  { key: 'skin-stylesheet', main: '{scheme}://{host}{/base*}/skin/pukiwiki.css' },
  { key: 'skin-stylesheet', main: '{scheme}://{host}{/base*}/skin/pukiwiki.css.php' },
  { key: 'stylesheet', main: '{scheme}://{host}{/base*}/pukiwiki.css' },
  { key: 'stylesheet', main: '{scheme}://{host}{/base*}/pukiwiki.css.php' },
  { key: 'skin', main: '{scheme}://{host}{/base*}/skin{/tail*}' },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}?{page}',
    aliases: ['{scheme}://{host}{/base*}/{script}?page={page}'],
    checks: { script: phpFileRegex, page: pageNameRegex },
  },
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}', checks: { script: phpFileRegex } },
  { key: 'script', main: '{scheme}://{host}/?{page}', checks: { page: pageNameRegex } },
  { key: 'script', main: '{scheme}://{host}/' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/tail*}', checks: { tail: isPageTail } },
])

export const pukiwiki = definePageUrls(pages, { lenient: { textCase: true } })
