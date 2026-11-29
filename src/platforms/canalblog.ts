import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['canalblog.com'] }

const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss' }])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const canalblog = {
  hosts,
  feeds: defineFeedUrls('canalblog', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
