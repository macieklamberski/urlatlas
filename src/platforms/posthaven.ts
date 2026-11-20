import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['posthaven.com'] }

const feeds = defineFeedUrls(
  'posthaven',
  [
    { key: 'posts', main: '{scheme}://{host}/posts.atom' },
    // Posthaven serves an undocumented per-tag Atom feed.
    { key: 'tag', main: '{scheme}://{host}/tag/{tag}.atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const posthaven = {
  hosts,
  feeds,
} satisfies Platform
