import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['goodreads.com', 'www.goodreads.com'] }

const checks = { userId: digitsRegex }

const feeds = feedRows([
  {
    key: 'shelf',
    main: 'https://www.goodreads.com/review/list_rss/{userId}?shelf={shelf}',
  },
  { key: 'reviews', main: 'https://www.goodreads.com/review/list_rss/{userId}' },
  { key: 'updates', main: 'https://www.goodreads.com/user/updates_rss/{userId}' },
  // A `key` parameter carries the account owner's private token, which no page gives, so these
  // rows only claim the feed.
  {
    key: 'private-shelf',
    main: 'https://www.goodreads.com/review/list_rss/{userId}?key={key}&shelf={shelf}',
  },
  {
    key: 'private-reviews',
    main: 'https://www.goodreads.com/review/list_rss/{userId}?key={key}',
  },
  {
    key: 'private-updates',
    main: 'https://www.goodreads.com/user/updates_rss/{userId}?key={key}',
  },
])

// A user page answers at /user/show/{id} and at its canonical /user/show/{id}-{slug}, and a review
// list the same way, with the shelf it shows in the query.
const pages = pageRows([
  {
    key: 'user',
    main: '{scheme}://{host}/user/show/{userId}{/tail*}',
    aliases: ['{scheme}://{host}/user/show/{userId}-{slug}{/tail*}'],
  },
  {
    key: 'reviews',
    main: '{scheme}://{host}/review/list/{userId}{/tail*}{?shelf}',
    aliases: ['{scheme}://{host}/review/list/{userId}-{slug}{/tail*}{?shelf}'],
  },
])

// An avatar carries a size token before its file name, and p8 is the largest. A user without a
// photo gets a silhouette under /nophoto/.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://s.gr-assets.com/assets/nophoto{/path*}' },
  {
    key: 'icon',
    main: 'https://images.gr-assets.com/users/{stamp}p8/{file}',
    aliases: ['https://images.gr-assets.com/users/{stamp}p{size}/{file}'],
    checks: { stamp: digitsRegex },
  },
])

export const goodreadsFeeds = defineFeedUrls('goodreads', feeds)

export const goodreadsPages = definePageUrls(pages, { hosts, checks })

export const goodreadsFavicons = defineFaviconUrls('goodreads', favicons)

export const goodreads = definePlatform({
  hosts,
  feeds: goodreadsFeeds,
  pages: goodreadsPages,
  favicons: goodreadsFavicons,
})
