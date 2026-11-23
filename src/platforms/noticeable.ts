import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['noticeable.news'] }

// A comma joins labels on a page, and `/{a},{b}.rss` answers 404.
const labelRegex = /^[^,]+$/

const checks = { label: labelRegex }

// A newspage serves its feeds on its own host, custom domains too. The `feed.*` rows read before
// the label rows, so a label named feed reads as the newspage feed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed.rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/feed.atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
  { key: 'label', main: '{scheme}://{host}/{label}.rss', format: 'rss' },
  { key: 'label', main: '{scheme}://{host}/{label}.atom', format: 'atom' },
  { key: 'label', main: '{scheme}://{host}/{label}.json', format: 'json' },
])

const pages = pageRows([])

export const noticeable = {
  hosts,
  feeds: defineFeedUrls('noticeable', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
