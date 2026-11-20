import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['blogalia.com'] }

// `www` is a tenant, as `www.blogalia.com` is Blogalia's own news blog.
const feeds = defineFeedUrls(
  'blogalia',
  [
    { key: 'posts', main: '{scheme}://{host}/rdf.xml', format: 'rdf' },
    { key: 'posts', main: '{scheme}://{host}/rss20.xml', format: 'rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    isWwwTenant: true,
  },
)

export const blogalia = {
  hosts,
  feeds,
} satisfies Platform
