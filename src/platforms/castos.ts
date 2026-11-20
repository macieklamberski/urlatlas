import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['castos.com'] }

// A feed id is letters and digits.
const feedIdRegex = /^[a-z0-9]+$/i

const feeds = defineFeedUrls(
  'castos',
  [
    {
      key: 'podcast',
      main: 'https://feeds.castos.com/{feedId}',
      aliases: [
        // The show site redirects /feed to its feeds.castos.com URL.
        '{scheme}://{host}/feed',
      ],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { feedId: feedIdRegex },
  },
)

export const castos = {
  hosts,
  feeds,
} satisfies Platform
