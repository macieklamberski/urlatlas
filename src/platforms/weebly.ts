import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['weebly.com'] }

const feeds = [{ key: 'blog', main: '{scheme}://{host}/{page}/feed' }] as const

const pages = [] as const

export const weebly = {
  hosts,
  feeds: defineFeedUrls('weebly', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
