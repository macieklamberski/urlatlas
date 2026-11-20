import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['ocnk.net'] }

// A shop on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = defineFeedUrls(
  'ocnk',
  [{ key: 'products', main: '{scheme}://{host}/rss/rss.php', format: 'rdf' }],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const ocnk = {
  hosts,
  feeds,
} satisfies Platform
