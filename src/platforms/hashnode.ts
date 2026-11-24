import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['hashnode.dev', 'hashnode.com'] }

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss.xml' }])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const hashnode = {
  hosts,
  feeds: defineFeedUrls('hashnode', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
