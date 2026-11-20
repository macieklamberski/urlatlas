import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['listed.to', 'www.listed.to'] }

// Listed serves the same feed at `/feed` and, by numeric author id, at `/authors/{id}/feed`.
const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://listed.to/@{username}/feed.rss',
    aliases: ['https://listed.to/@{username}/feed', 'https://listed.to/authors/{id}/feed'],
  },
])

const pages = pageRows([{ key: 'blog', main: 'https://listed.to/@{username}/{*}' }])

export const listed = {
  hosts,
  feeds: defineFeedUrls('listed', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
