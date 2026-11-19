import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['geoblog.pl'] }

const feeds = defineFeedUrls(
  'geoblog',
  [{ key: 'trip', main: '{scheme}://{host}/podroz/rss/{tripId}.xml' }],
  { hosts: { tenants: hosts.tenants } },
)

export const geoblog = {
  hosts,
  feeds,
} satisfies Platform
