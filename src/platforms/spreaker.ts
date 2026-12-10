import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['spreaker.com', 'www.spreaker.com'] }

// A show id is digits, and a word in its place answers 404.
const checks = { showId: digitsRegex }

const feeds = feedRows([
  { key: 'podcast', main: 'https://www.spreaker.com/show/{showId}/episodes/feed' },
  // Removal candidate: a feed of one setting the reader picks.
  // The same feed cut to its newest episodes, as `items/3`.
  {
    key: 'podcast',
    main: 'https://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
  },
  // A user with one show answers 301 to that show's feed. A user with no show or with several
  // answers 404.
  { key: 'podcast', main: 'https://www.spreaker.com/user/{userId}/episodes/feed' },
])

// `/show/{showId}` answers 301 to the show's page, which ends its slug with the show id.
const pages = urlRows([
  { key: 'show', main: 'https://www.spreaker.com/show/{showId}{/tail*}' },
  {
    key: 'show',
    main: 'https://www.spreaker.com/podcast/{slug}--{showId}{/tail*}',
    checks: { slug: wordOrHyphenRegex },
  },
])

export const spreaker = definePlatform({
  hosts,
  feeds: defineFeedUrls('spreaker', feeds, { checks }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
})
