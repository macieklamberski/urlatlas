import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['hashnode.dev', 'hashnode.com'] }

const feeds = [{ key: 'blog', main: '{scheme}://{host}/rss.xml' }] as const

const pages = [] as const

export const hashnode = {
  hosts,
  feeds: defineFeedUrls('hashnode', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
