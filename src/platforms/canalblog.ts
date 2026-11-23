import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['canalblog.com'] }

const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss' }])

const pages = pageRows([])

export const canalblog = {
  hosts,
  feeds: defineFeedUrls('canalblog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
