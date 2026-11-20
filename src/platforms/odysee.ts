import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['odysee.com', 'www.odysee.com'] }

// A colon ends a channel name, so `@alice:5:6` is no channel `alice:5`.
const nameRegex = /^[^/:]+$/
// A claim ID is hex, whole or cut to its first characters.
const hexRegex = /^[0-9a-f]+$/i

const feeds = defineFeedUrls(
  'odysee',
  [
    {
      key: 'videos',
      main: 'https://odysee.com/$/rss/@{name}:{claimId}',
      aliases: [
        // The same feed with the claim ID as its own path segment.
        'https://odysee.com/$/rss/@{name}/{claimId}',
      ],
    },
  ],
  {
    checks: { name: nameRegex, claimId: hexRegex },
  },
)

export const odysee = {
  hosts,
  feeds,
} satisfies Platform
