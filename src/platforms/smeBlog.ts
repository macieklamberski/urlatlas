import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['blog.sme.sk'] }

const feeds = feedRows([
  { key: 'site', main: 'https://blog.sme.sk/rss' },
  { key: 'posts', main: 'https://blog.sme.sk/{username}/rss' },
])

const pages = pageRows([
  { key: 'home', main: 'https://blog.sme.sk' },
  { key: 'blog', main: 'https://blog.sme.sk/{username}/{*}' },
])

export const smeBlog = {
  hosts,
  feeds: defineFeedUrls('sme-blog', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
