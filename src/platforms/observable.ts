import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['observablehq.com', 'www.observablehq.com'] }

const feeds = defineFeedUrls('observable', [
  { key: 'recent', main: 'https://api.observablehq.com/documents/public.rss' },
  { key: 'trending', main: 'https://api.observablehq.com/documents/trending.rss' },
  {
    key: 'collection',
    main: 'https://api.observablehq.com/collection/@{owner}/{collection}.rss',
  },
  { key: 'notebooks', main: 'https://api.observablehq.com/documents/@{owner}.rss' },
])

export const observable = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
