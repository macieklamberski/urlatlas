import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['serve.podhome.fm'] }

// A feed id is a GUID, with or without hyphens, so `xslsheet`, the stylesheet every feed links
// under /rss/, is no feed.
const feedIdRegex =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[0-9a-f]{32})$/i

const checks = { feedId: feedIdRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://serve.podhome.fm/rss/{feedId}' }])

const pages = pageRows([])

export const podhome = {
  hosts,
  feeds: defineFeedUrls('podhome', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
