import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['plurk.com', 'www.plurk.com'] }

const feeds = feedRows([
  { key: 'responses', main: 'https://www.plurk.com/p/{postId}.xml' },
  // A user page links this spelling, and the feed names the `/user/` one as its self link.
  {
    key: 'plurks',
    main: 'https://www.plurk.com/{username}.xml',
    aliases: ['https://www.plurk.com/user/{username}.xml'],
  },
])

// A post and a user read the same under the mobile `/m` prefix. A name carries no dot, so a dotted
// segment such as robots.txt is a file of the site.
// `/m` is the mobile site's home and `/p` or `/u` alone names no post or user, so each is a
// fixed row above the user row. Each answers the same with or without its trailing slash.
const pages = urlRows([
  {
    key: 'post',
    main: 'https://plurk.com/p/{postId}{/tail*}',
    aliases: ['https://plurk.com/m/p/{postId}{/tail*}'],
  },
  {
    key: 'user',
    main: 'https://plurk.com/u/{username}{/tail*}',
    aliases: ['https://plurk.com/m/u/{username}{/tail*}', 'https://plurk.com/m/{username}{/tail*}'],
    checks: { username: dotlessRegex },
  },
  { key: 'app', main: 'https://plurk.com/m', lenient: { trailingSlash: true } },
  { key: 'app', main: 'https://plurk.com/p', lenient: { trailingSlash: true } },
  { key: 'app', main: 'https://plurk.com/u', lenient: { trailingSlash: true } },
  { key: 'user', main: 'https://plurk.com/{username}{/tail*}', checks: { username: dotlessRegex } },
])

export const plurk = definePlatform({
  hosts,
  feeds: defineFeedUrls('plurk', feeds),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
})
