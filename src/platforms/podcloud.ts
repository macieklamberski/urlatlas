import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['lepodcast.fr'] }

const feeds = [
  { key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] },
] as const

const pages = [] as const

export const podcloud = {
  hosts,
  feeds: defineFeedUrls('podcloud', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
