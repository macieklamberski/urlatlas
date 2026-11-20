import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A forum is self-hosted on any domain, so the table only builds its feeds.
const feeds = [
  { key: 'node', main: '{root}/topics/node{node}/feed' },
  { key: 'topics', main: '{root}/topics/feed' },
] as const

const pages = [] as const

export const homeland = {
  feeds: defineFeedUrls('homeland', feeds),
  pages: defineUrls(pages),
} satisfies Platform
