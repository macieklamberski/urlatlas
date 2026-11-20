import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['neocities.org', 'www.neocities.org'], tenants: ['neocities.org'] }

const feeds = [{ key: 'updates', main: 'https://neocities.org/site/{username}.rss' }] as const

const pages = [] as const

export const neocities = {
  hosts,
  feeds: defineFeedUrls('neocities', feeds),
  pages: defineUrls(pages),
} satisfies Platform
