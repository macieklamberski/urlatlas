import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['spreaker.com', 'www.spreaker.com'] }

const feeds = defineFeedUrls(
  'spreaker',
  [
    { key: 'podcast', main: 'https://www.spreaker.com/show/{showId}/episodes/feed' },
    // Removal candidate: a feed of one setting the reader picks.
    // The same feed cut to its newest episodes, as `items/3`.
    {
      key: 'podcast',
      main: 'https://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
    },
  ],
  // A show id is digits, and a word in its place answers 404.
  { checks: { showId: digitsRegex } },
)

export const spreaker = {
  hosts,
  feeds,
} satisfies Platform
