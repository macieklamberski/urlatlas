import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['teletype.in'] }

const feeds = feedRows([
  { key: 'posts', main: 'https://teletype.in/rss/{username}', format: 'rss' },
  { key: 'posts', main: 'https://teletype.in/atom/{username}', format: 'atom' },
])

const pages = pageRows([])

export const teletype = {
  hosts,
  feeds: defineFeedUrls('teletype', feeds),
  pages: defineUrls(pages),
} satisfies Platform
