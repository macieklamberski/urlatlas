import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

// stpg.dev is OpenStatus's short domain, and serves every status page under the same slug.
const tenantDomains = ['openstatus.dev', 'stpg.dev']

// A status page is known by its markup, so its feeds are built on any origin, and claimed only on
// a tenant of OpenStatus's own domains, since a custom domain does not name the platform.
const feeds = definePlatformFeeds(
  [
    { key: 'openstatus:updates', template: '{root}/feed/rss', format: 'rss' },
    { key: 'openstatus:updates', template: '{root}/feed/atom', format: 'atom' },
  ],
  { tenantDomains },
)

export const openstatus = {
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
