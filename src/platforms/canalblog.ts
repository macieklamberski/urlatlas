import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['canalblog.com'] }

const feeds = [{ key: 'posts', main: '{scheme}://{host}/rss' }] as const

const pages = [] as const

export const canalblog = {
  hosts,
  feeds: defineFeedUrls('canalblog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
