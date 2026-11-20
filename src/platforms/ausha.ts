import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['podcast.ausha.co', 'smartlink.ausha.co'] }

const feeds = [{ key: 'podcast', main: 'https://feed.ausha.co/{feedId}' }] as const

const pages = [] as const

export const ausha = {
  hosts,
  feeds: defineFeedUrls('ausha', feeds),
  pages: defineUrls(pages),
} satisfies Platform
