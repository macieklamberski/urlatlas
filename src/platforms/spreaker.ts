import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['spreaker.com', 'www.spreaker.com'] }

const feeds = defineFeedUrls('spreaker', [
  { key: 'podcast', main: 'https://www.spreaker.com/show/{showId}/episodes/feed' },
  // The same feed cut to its newest episodes, as `items/3`.
  {
    key: 'podcast',
    main: 'https://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
  },
])

export const spreaker = {
  hosts,
  feeds,
} satisfies Platform
