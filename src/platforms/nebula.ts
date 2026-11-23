import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['nebula.tv', 'www.nebula.tv'] }

// Originals is also a category, so its row comes before the category row that would read it.
const feeds = feedRows([
  { key: 'videos', main: 'https://rss.nebula.app/video/channels/{slug}.rss' },
  { key: 'videos-plus', main: 'https://rss.nebula.app/video/channels/{slug}.rss?plus=true' },
  { key: 'originals', main: 'https://rss.nebula.app/video/categories/originals.rss' },
  { key: 'category', main: 'https://rss.nebula.app/video/categories/{category}.rss' },
  {
    key: 'category-plus',
    main: 'https://rss.nebula.app/video/categories/{category}.rss?plus=true',
  },
  { key: 'videos-all', main: 'https://rss.nebula.app/video.rss' },
  { key: 'videos-all-plus', main: 'https://rss.nebula.app/video.rss?plus=true' },
  { key: 'channels', main: 'https://rss.nebula.app/video/channels.rss' },
])

// The root and /videos redirect to /explore, the videos of every channel, which a `category` query
// narrows. Any other first segment names a channel.
const pages = pageRows([
  {
    key: 'explore',
    main: 'https://nebula.tv/explore/{*}?category={category}',
    aliases: [
      'https://nebula.tv/videos/{*}?category={category}',
      'https://nebula.tv?category={category}',
    ],
  },
  {
    key: 'explore',
    main: 'https://nebula.tv/explore/{*}',
    aliases: ['https://nebula.tv/videos/{*}', 'https://nebula.tv'],
  },
  { key: 'channel', main: 'https://nebula.tv/{slug}/{*}' },
])

export const nebula = {
  hosts,
  feeds: defineFeedUrls('nebula', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
