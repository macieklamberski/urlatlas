import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A pod is self-hosted on any domain, so the table only builds its feed. v2 answers 404 on some
// instances that still serve v1.
const feeds = feedRows([{ key: 'channel', main: '{root}/api/v1/channels/{channel}/rss' }])

const pages = pageRows([])

export const funkwhale = {
  feeds: defineFeedUrls('funkwhale', feeds),
  pages: defineUrls(pages),
} satisfies Platform
