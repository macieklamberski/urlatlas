import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['proboards.com', 'freeforums.net', 'boards.net'] }

// A forum on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = defineFeedUrls(
  'proboards',
  [{ key: 'posts', main: '{scheme}://{host}/rss/public' }],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const proboards = {
  hosts,
  feeds,
} satisfies Platform
