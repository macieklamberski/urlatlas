import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['weblog.lol'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rss.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}/{*}' }])

export const weblogLol = {
  hosts,
  feeds: defineFeedUrls('weblog-lol', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
