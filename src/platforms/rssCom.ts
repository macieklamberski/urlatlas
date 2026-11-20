import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['rss.com', 'www.rss.com'] }

const feeds = defineFeedUrls('rss-com', [
  { key: 'podcast', main: 'https://media.rss.com/{show}/feed.xml' },
])

export const rssCom = {
  hosts,
  feeds,
} satisfies Platform
