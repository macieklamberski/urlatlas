import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['jellypod.com'] }

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://{host}/rss' }])

const pages = pageRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const jellypod = {
  hosts,
  feeds: defineFeedUrls('jellypod', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
