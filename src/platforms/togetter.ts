import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['togetter.com', 'www.togetter.com'] }

const feeds = feedRows([
  { key: 'news', main: 'https://togetter.com/rss/news' },
  { key: 'hot', main: 'https://togetter.com/rss/hot' },
  { key: 'recent', main: 'https://togetter.com/rss/recent' },
  // A curator's feed moved to posfie.com, and the togetter.com one redirects there with a 301.
  {
    key: 'curator',
    main: 'https://posfie.com/@{username}/rss',
    aliases: ['https://togetter.com/rss/id/{username}'],
  },
])

const pages = pageRows([
  { key: 'user', main: 'https://togetter.com/id/{username}/{*}' },
  { key: 'recent', main: 'https://togetter.com/recent/{*}' },
  { key: 'home', main: 'https://togetter.com/{*}' },
])

export const togetter = {
  hosts,
  feeds: defineFeedUrls('togetter', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
