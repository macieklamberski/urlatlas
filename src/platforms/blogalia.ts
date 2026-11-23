import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['blogalia.com'] }

// `www` is a tenant, as `www.blogalia.com` is Blogalia's own news blog.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rdf.xml', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/rss20.xml', format: 'rss' },
])

const pages = pageRows([])

export const blogalia = {
  hosts,
  feeds: defineFeedUrls('blogalia', feeds, { hosts, isWwwTenant: true }),
  pages: defineUrls(pages, { hosts, isWwwTenant: true }),
} satisfies Platform
