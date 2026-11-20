import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['rss.com', 'www.rss.com'] }

const feeds = [{ key: 'podcast', main: 'https://media.rss.com/{show}/feed.xml' }] as const

const pages = [] as const

export const rssCom = {
  hosts,
  feeds: defineFeedUrls('rss-com', feeds),
  pages: defineUrls(pages),
} satisfies Platform
