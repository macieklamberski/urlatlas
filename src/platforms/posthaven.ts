import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['posthaven.com'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/posts.atom' },
  // Posthaven serves an undocumented per-tag Atom feed.
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}.atom' },
])

const pages = pageRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const posthaven = {
  hosts,
  feeds: defineFeedUrls('posthaven', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
