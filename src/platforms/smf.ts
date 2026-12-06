import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A forum of any domain is known only by its marker, so its feeds are built here but not claimed.
// The feed arguments are joined by semicolons into the one `action` value.
const feeds = feedRows([
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}?action=.xml;type=rss2;board={board}',
    format: 'rss',
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}?action=.xml;type=atom;board={board}',
    format: 'atom',
  },
  { key: 'posts', main: '{scheme}://{host}{/base*}?action=.xml;type=rss2', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}?action=.xml;type=atom', format: 'atom' },
])

// A board page names its board and the first topic it lists, as `?board=11.0`. The forum's script
// url is its folder, and a guest without cookies gets it with a `PHPSESSID` query appended. SMF
// joins query pairs by `;` as well as `&`, as `?action=forum;board=11.0`.
const pages = urlRows([
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}?board={board}.{start}',
    aliases: ['{scheme}://{host}{/base*}?board={board}'],
    checks: { board: digitsRegex, start: digitsRegex },
  },
  { key: 'script', main: '{scheme}://{host}{/base*}' },
])

export const smf = definePlatform({
  feeds: defineFeedUrls('smf', feeds),
  pages: definePageUrls(pages, { lenient: { semicolonSeparator: true, textCase: true } }),
})
