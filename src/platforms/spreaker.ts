import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['spreaker.com', 'www.spreaker.com'] }

// A show id is digits, and a word in its place answers 404.
const feedChecks = { showId: digitsRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  { key: 'podcast', main: 'https://www.spreaker.com/show/{showId}/episodes/feed' },
  // Removal candidate: a feed of one setting the reader picks.
  // The same feed cut to its newest episodes, as `items/3`.
  {
    key: 'podcast',
    main: 'https://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
  },
])

// `/show/{showId}` answers 301 to the show's page, which ends its slug with the show id.
const pages = pageRows([
  { key: 'show', main: 'https://www.spreaker.com/show/{showId}{/tail*}' },
  {
    key: 'show',
    main: 'https://www.spreaker.com/podcast/{slug}--{showId}{/tail*}',
    checks: { slug: wordOrHyphenRegex },
  },
])

export const spreaker = {
  hosts,
  feeds: defineFeedUrls('spreaker', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
