import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['eklablog.com'] }

// A blog off the domains is known only by its marker, so its feeds are built here but not claimed.
const feeds = defineFeedUrls(
  'eklablog',
  [
    { key: 'posts', main: '{scheme}://{host}/rss' },
    { key: 'comments', main: '{scheme}://{host}/rss/comments' },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const eklablog = {
  hosts,
  feeds,
} satisfies Platform
