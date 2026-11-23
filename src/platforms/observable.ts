import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['observablehq.com', 'www.observablehq.com'] }

const feeds = feedRows([
  { key: 'recent', main: 'https://api.observablehq.com/documents/public.rss' },
  { key: 'trending', main: 'https://api.observablehq.com/documents/trending.rss' },
  {
    key: 'collection',
    main: 'https://api.observablehq.com/collection/@{owner}/{collection}.rss',
  },
  { key: 'notebooks', main: 'https://api.observablehq.com/documents/@{owner}.rss' },
])

// /recent redirects to /public?sort=publish_time and /trending to /public. A collection's live
// address carries a `-` segment.
const pages = pageRows([
  {
    key: 'recent',
    main: 'https://observablehq.com/recent',
    aliases: ['https://observablehq.com/public?sort=publish_time'],
  },
  {
    key: 'trending',
    main: 'https://observablehq.com/trending',
    aliases: ['https://observablehq.com/public?sort={sort}', 'https://observablehq.com/public'],
  },
  {
    key: 'collection',
    main: 'https://observablehq.com/@{owner}/collection/{collection}/{*}',
    aliases: ['https://observablehq.com/@{owner}/-/collection/{collection}/{*}'],
  },
  { key: 'user', main: 'https://observablehq.com/@{owner}/{*}' },
])

export const observable = {
  hosts,
  feeds: defineFeedUrls('observable', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
