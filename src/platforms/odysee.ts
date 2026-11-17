import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['odysee.com', 'www.odysee.com'] }

const feeds = definePlatformFeeds([
  {
    key: 'odysee:videos',
    main: 'https://odysee.com/$/rss/@{name}:{claimId}',
    aliases: [
      // The same feed with the claim ID as its own path segment.
      'https://odysee.com/$/rss/@{name}/{claimId}',
    ],
  },
])

export const odysee = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
