import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['transistor.fm'] }

const feeds = [{ key: 'podcast', main: 'https://feeds.transistor.fm/{slug}' }] as const

const pages = [] as const

export const transistor = {
  hosts,
  feeds: defineFeedUrls('transistor', feeds),
  pages: defineUrls(pages),
} satisfies Platform
