import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['blogalia.com'] }

// `www` is a tenant, as `www.blogalia.com` is Blogalia's own news blog.
const feeds = [
  { key: 'posts', main: '{scheme}://{host}/rdf.xml', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/rss20.xml', format: 'rss' },
] as const

const pages = [] as const

export const blogalia = {
  hosts,
  feeds: defineFeedUrls('blogalia', feeds, { hosts, isWwwTenant: true }),
  pages: defineUrls(pages, { hosts, isWwwTenant: true }),
} satisfies Platform
