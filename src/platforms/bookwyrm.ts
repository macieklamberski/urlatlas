import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// An instance runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed.
const feeds = feedRows([
  // A shelf is also served under `shelf`, with the same items, and the feed links its page under
  // `books`.
  {
    key: 'shelf',
    main: '{scheme}://{host}{/base*}/user/{username}/books/{shelf}/rss',
    aliases: ['{scheme}://{host}{/base*}/user/{username}/shelf/{shelf}/rss'],
  },
  { key: 'activity', main: '{scheme}://{host}{/base*}/user/{username}/rss' },
  { key: 'reviews', main: '{scheme}://{host}{/base*}/user/{username}/rss-reviews' },
  { key: 'quotes', main: '{scheme}://{host}{/base*}/user/{username}/rss-quotes' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/user/{username}/rss-comments' },
])

// The profile root always carries the user's avatar, while a shelf page does not. Every other
// page under a user reads as that user.
const pages = pageRows([
  {
    key: 'profile',
    main: '{scheme}://{host}{/base*}/user/{username}',
    lenient: { trailingSlash: true },
  },
  {
    key: 'shelf',
    main: '{scheme}://{host}{/base*}/user/{username}/books/{shelf}{/tail*}',
    aliases: ['{scheme}://{host}{/base*}/user/{username}/shelf/{shelf}{/tail*}'],
  },
  { key: 'user', main: '{scheme}://{host}{/base*}/user/{username}{/tail*}' },
])

// A user who never uploaded an avatar is served default_avi.jpg. An instance that names its static
// files by their content serves the same file under a hash of it, the same hash on every instance.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: '{scheme}://{host}{/base*}/images/default_avi.jpg',
    aliases: ['{scheme}://{host}{/base*}/images/default_avi.{hash}.jpg'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
])

export const bookwyrm = definePlatform({
  feeds: defineFeedUrls('bookwyrm', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
  favicons: defineFaviconUrls('bookwyrm', favicons, { checks: { hash: hexRegex } }),
})
