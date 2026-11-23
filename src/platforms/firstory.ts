import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['open.firstory.me', 'open.firstory.fm'], tenants: ['firstory.cc'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feed.firstory.me/rss/user/{cuid}',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      'https://open.firstory.me/rss/user/{cuid}',
      'https://open.firstory.fm/rss/user/{cuid}',
    ],
  },
])

const pages = pageRows([])

export const firstory = {
  hosts,
  feeds: defineFeedUrls('firstory', feeds),
  pages: defineUrls(pages),
} satisfies Platform
