import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['open.firstory.me', 'open.firstory.fm'], tenants: ['firstory.cc'] }

const feeds = defineFeedUrls('firstory', [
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

export const firstory = {
  hosts,
  feeds,
} satisfies Platform
