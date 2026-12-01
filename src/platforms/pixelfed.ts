import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/users/{username}.atom' }])

// A profile sits at `/{username}` and at `/users/{username}`, with or without a trailing slash.
const pages = pageRows([
  { key: 'user', main: '{scheme}://{host}/users/{username}' },
  { key: 'user', main: '{scheme}://{host}/{username}' },
])

// An account without an uploaded avatar carries default.jpg or default.png.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://{host}{/base*}/avatars/default.{extension}' },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const pixelfed = definePlatform({
  feeds: defineFeedUrls('pixelfed', feeds),
  pages: definePageUrls(pages, { lenient: { trailingSlash: true, fixedCase: true } }),
  favicons: defineFaviconUrls('pixelfed', favicons),
})
