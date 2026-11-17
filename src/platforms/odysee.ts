import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['odysee.com', 'www.odysee.com']

const feeds = definePlatformFeeds([
  { key: 'odysee:videos', template: 'https://odysee.com/$/rss/@{name}:{claimId}' },
  // The same feed with the claim ID as its own path segment.
  { key: 'odysee:videos', template: 'https://odysee.com/$/rss/@{name}/{claimId}', isAlias: true },
])

export const odysee = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
