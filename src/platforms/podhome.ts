import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['serve.podhome.fm'] }

// A feed id is a GUID, with or without hyphens, so `xslsheet`, the stylesheet every feed links
// under /rss/, is no feed.
const feedIdRegex =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[0-9a-f]{32})$/i

const checks = { feedId: feedIdRegex }

const feeds = [{ key: 'podcast', main: 'https://serve.podhome.fm/rss/{feedId}' }] as const

const pages = [] as const

export const podhome = {
  hosts,
  feeds: defineFeedUrls('podhome', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
