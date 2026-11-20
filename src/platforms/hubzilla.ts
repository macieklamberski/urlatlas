import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// A hub is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([{ key: 'channel', main: '{root}/feed/{channel}' }])

const pages = pageRows([])

export const hubzilla = {
  feeds: defineFeedUrls('hubzilla', feeds),
  pages: defineUrls(pages),
} satisfies Platform
