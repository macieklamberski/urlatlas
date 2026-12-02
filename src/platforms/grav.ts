import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A site is self-hosted on any domain, so the table only builds its feeds. The site root has no
// path to suffix, so its feed is `/.rss`.
const feeds = feedRows([
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}.rss', format: 'rss' },
  { key: 'page', main: '{scheme}://{host}{/base*}/.rss', format: 'rss' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}.atom', format: 'atom' },
  { key: 'page', main: '{scheme}://{host}{/base*}/.atom', format: 'atom' },
])

// Grav serves `/blog.html` as the `/blog` page, whose feed is `/blog.rss`, and pages a listing
// with a `page:{n}` parameter. Themes and plugins load their styles and scripts from the `user`
// folder, so a link to one names the site whatever its theme.
const pages = pageRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/user/themes{/tail*}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/user/plugins{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page:{n}/', checks: { n: digitsRegex } },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}/page:{n}/', checks: { n: digitsRegex } },
  // A page with a trailing slash is the page, not the folder of an install: its feed is
  // `/blog.rss`, never `/blog/.rss`.
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}/' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page:{n}', checks: { n: digitsRegex } },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}/page:{n}', checks: { n: digitsRegex } },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}.html' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}' },
])

export const grav = definePlatform({
  feeds: defineFeedUrls('grav', feeds),
  pages: definePageUrls(pages, { lenient: { fixedCase: true } }),
})
