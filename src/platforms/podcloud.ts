import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['lepodcast.fr'] }

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] },
])

const pages = pageRows([])

export const podcloud = {
  hosts,
  feeds: defineFeedUrls('podcloud', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
