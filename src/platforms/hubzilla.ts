import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

// A hub is self-hosted on any domain, so the table only builds its feed.
const feeds = [{ key: 'channel', main: '{root}/feed/{channel}' }] as const

const pages = [] as const

export const hubzilla = {
  feeds: defineFeedUrls('hubzilla', feeds),
  pages: defineUrls(pages),
} satisfies Platform
