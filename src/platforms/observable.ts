import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['observablehq.com', 'www.observablehq.com'] }

const feeds = [
  { key: 'recent', main: 'https://api.observablehq.com/documents/public.rss' },
  { key: 'trending', main: 'https://api.observablehq.com/documents/trending.rss' },
  {
    key: 'collection',
    main: 'https://api.observablehq.com/collection/@{owner}/{collection}.rss',
  },
  { key: 'notebooks', main: 'https://api.observablehq.com/documents/@{owner}.rss' },
] as const

const pages = [] as const

export const observable = {
  hosts,
  feeds: defineFeedUrls('observable', feeds),
  pages: defineUrls(pages),
} satisfies Platform
