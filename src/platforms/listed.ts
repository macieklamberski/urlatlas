import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['listed.to', 'www.listed.to'] }

// Listed serves the same feed at `/feed` and, by numeric author id, at `/authors/{id}/feed`.
const feeds = [
  {
    key: 'blog',
    main: 'https://listed.to/@{username}/feed.rss',
    aliases: ['https://listed.to/@{username}/feed', 'https://listed.to/authors/{id}/feed'],
  },
] as const

const pages = [{ key: 'blog', main: 'https://listed.to/@{username}/{*}' }] as const

export const listed = {
  hosts,
  feeds: defineFeedUrls('listed', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
