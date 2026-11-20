import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['jellypod.com'] }

const feeds = [{ key: 'podcast', main: '{scheme}://{host}/rss' }] as const

const pages = [] as const

export const jellypod = {
  hosts,
  feeds: defineFeedUrls('jellypod', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
