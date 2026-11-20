import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['learnku.com', 'www.learnku.com'] }

const feeds = [
  { key: 'site', main: 'https://learnku.com/feed' },
  { key: 'community', main: 'https://learnku.com/{community}/feed' },
] as const

const pages = [
  { key: 'home', main: 'https://learnku.com' },
  { key: 'community', main: 'https://learnku.com/{community}/{*}' },
] as const

export const learnku = {
  hosts,
  feeds: defineFeedUrls('learnku', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
