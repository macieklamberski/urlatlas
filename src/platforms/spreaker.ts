import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['spreaker.com', 'www.spreaker.com'] }

// A show id is digits, and a word in its place answers 404.
const checks = { showId: digitsRegex }

const feeds = [
  { key: 'podcast', main: 'https://www.spreaker.com/show/{showId}/episodes/feed' },
  // Removal candidate: a feed of one setting the reader picks.
  // The same feed cut to its newest episodes, as `items/3`.
  {
    key: 'podcast',
    main: 'https://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
  },
] as const

const pages = [] as const

export const spreaker = {
  hosts,
  feeds: defineFeedUrls('spreaker', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
