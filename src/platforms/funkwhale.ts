import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A pod is self-hosted on any domain, so the table only builds its feed. v2 answers 404 on some
// instances that still serve v1.
const feeds = [{ key: 'channel', main: '{root}/api/v1/channels/{channel}/rss' }] as const

const pages = [] as const

export const funkwhale = {
  feeds: defineFeedUrls('funkwhale', feeds),
  pages: defineUrls(pages),
} satisfies Platform
