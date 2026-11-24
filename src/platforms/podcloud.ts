import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['lepodcast.fr'] }

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] },
])

const pages = pageRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const podcloud = {
  hosts,
  feeds: defineFeedUrls('podcloud', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
