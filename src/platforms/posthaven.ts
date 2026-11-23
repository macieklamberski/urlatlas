import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['posthaven.com'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/posts.atom' },
  // Posthaven serves an undocumented per-tag Atom feed.
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}.atom' },
])

const pages = pageRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const posthaven = {
  hosts,
  feeds: defineFeedUrls('posthaven', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
