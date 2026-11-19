import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['odysee.com', 'www.odysee.com'] }

const nameRegex = /^[^/:]+$/
const hexRegex = /^[0-9a-f]+$/i

// A colon ends a channel name, so `@alice:5:6` is no channel `alice:5`.
const isName = (value: string): boolean => nameRegex.test(value)

// A claim ID is hex, whole or cut to its first characters.
const isHex = (value: string): boolean => hexRegex.test(value)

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
  { checks: { name: isName, claimId: isHex } },
)

export const odysee = {
  hosts,
  feeds,
} satisfies Platform
