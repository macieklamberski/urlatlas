import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['castos.com'] }

// A feed id is letters and digits.
const feedIdRegex = /^[a-z0-9]+$/i

const checks = { feedId: feedIdRegex }

const feeds = [
  {
    key: 'podcast',
    main: 'https://feeds.castos.com/{feedId}',
    aliases: [
      // The show site redirects /feed to its feeds.castos.com URL.
      '{scheme}://{host}/feed',
    ],
  },
] as const

const pages = [] as const

export const castos = {
  hosts,
  feeds: defineFeedUrls('castos', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
