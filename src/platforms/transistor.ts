import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['transistor.fm'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.transistor.fm/{slug}' }])

const pages = pageRows([])

export const transistor = {
  hosts,
  feeds: defineFeedUrls('transistor', feeds),
  pages: defineUrls(pages),
} satisfies Platform
