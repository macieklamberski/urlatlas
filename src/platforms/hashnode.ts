import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['hashnode.dev', 'hashnode.com'] }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss.xml' }])

const pages = pageRows([])

export const hashnode = {
  hosts,
  feeds: defineFeedUrls('hashnode', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
