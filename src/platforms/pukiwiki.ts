import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { phpFileRegex } from '../utils/urls.js'

// A wiki of any domain is known only by its marker, so its feed is built here but not claimed. A
// wiki served from its directory names no script in its URLs.
const feeds = feedRows([
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/{script}?cmd=rss' },
  { key: 'recent-changes', main: '{scheme}://{host}{/base*}/?cmd=rss' },
])

// A wiki's script ends in `.php`, and its default stylesheet sits in a `skin/` directory under the
// wiki's root. PukiWiki 1.4 serves the default stylesheet as `pukiwiki.css.php`, 1.5 as
// `pukiwiki.css`, and a site that moves it out of `skin/` names no root with it.
const pages = pageRows([
  { key: 'skin-stylesheet', main: '{scheme}://{host}{/base*}/skin/pukiwiki.css' },
  { key: 'skin-stylesheet', main: '{scheme}://{host}{/base*}/skin/pukiwiki.css.php' },
  { key: 'stylesheet', main: '{scheme}://{host}{/base*}/pukiwiki.css' },
  { key: 'stylesheet', main: '{scheme}://{host}{/base*}/pukiwiki.css.php' },
  { key: 'skin', main: '{scheme}://{host}{/base*}/skin{/tail*}' },
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}', checks: { script: phpFileRegex } },
  { key: 'script', main: '{scheme}://{host}{/base*}{/tail*}', checks: { tail: phpFileRegex } },
  { key: 'page', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const pukiwiki = definePlatform({
  feeds: defineFeedUrls('pukiwiki', feeds),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
})
