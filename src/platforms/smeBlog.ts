import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['blog.sme.sk'] }

const feeds = [
  { key: 'site', main: 'https://blog.sme.sk/rss' },
  { key: 'posts', main: 'https://blog.sme.sk/{username}/rss' },
] as const

const pages = [] as const

export const smeBlog = {
  hosts,
  feeds: defineFeedUrls('sme-blog', feeds),
  pages: defineUrls(pages),
} satisfies Platform
