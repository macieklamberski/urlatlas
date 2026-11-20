import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['geoblog.pl'] }

const feeds = defineFeedUrls(
  'geoblog',
  [{ key: 'trip', main: '{scheme}://{host}/podroz/rss/{tripId}.xml' }],
  // A trip id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { tripId: digitsRegex },
  },
)

export const geoblog = {
  hosts,
  feeds,
} satisfies Platform
