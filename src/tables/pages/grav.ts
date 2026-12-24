import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Grav serves `/blog.html` as the `/blog` page, whose feed is `/blog.rss`, and pages a listing
// with a `page:{n}` parameter. Themes and plugins load their styles and scripts from the `user`
// folder, so a link to one names the site whatever its theme.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/user/themes{/tail*}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/user/plugins{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/page:{n}/', checks: { n: digitsRegex } },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}/page:{n}/', checks: { n: digitsRegex } },
  // A page with a trailing slash is the page, not the folder of an install: its feed is
  // `/blog.rss`, never `/blog/.rss`.
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}/' },
  {
    key: 'home',
    main: '{scheme}://{host}{/base*}',
    aliases: ['{scheme}://{host}{/base*}/.rss', '{scheme}://{host}{/base*}/.atom'],
  },
  { key: 'home', main: '{scheme}://{host}{/base*}/page:{n}', checks: { n: digitsRegex } },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}/page:{n}', checks: { n: digitsRegex } },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}.html' },
  {
    key: 'page',
    main: '{scheme}://{host}{/base*}{/path*}',
    aliases: ['{scheme}://{host}{/base*}{/path*}.rss', '{scheme}://{host}{/base*}{/path*}.atom'],
  },
])

export const grav = definePageUrls(pages, { lenient: { textCase: true } })
