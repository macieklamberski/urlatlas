import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['royalroad.com', 'www.royalroad.com'] }

// The fiction page advertises /syndication/{id}. The chapter page links /fiction/syndication/{id},
// which serves the same feed. A `count` only caps how many chapters the feed lists.
const feeds = defineFeedUrls('royalroad', [
  {
    key: 'fiction',
    main: 'https://www.royalroad.com/syndication/{fictionId}',
    aliases: ['https://www.royalroad.com/fiction/syndication/{fictionId}'],
  },
  {
    key: 'fiction',
    main: 'https://www.royalroad.com/syndication/{fictionId}?count={count}',
  },
])

export const royalroad = {
  hosts,
  feeds,
} satisfies Platform
