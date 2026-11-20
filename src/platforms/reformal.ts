import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['reformal.ru', 'idea.informer.com'] }

// A project serves the same feed with an `ia` idea id in the query, which the table reads as an
// extra parameter.
const feeds = defineFeedUrls(
  'reformal',
  [{ key: 'feedback', main: '{scheme}://{host}/proj/rss' }],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const reformal = {
  hosts,
  feeds,
} satisfies Platform
