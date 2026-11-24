import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['odysee.com', 'www.odysee.com'] }

// A colon ends a channel name, so `@alice:5:6` is no channel `alice:5`.
const nameRegex = /^[^/:]+$/
// A claim ID is hex, whole or cut to its first characters.
const hexRegex = /^[0-9a-f]+$/i

const feedChecks = { name: nameRegex, claimId: hexRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  {
    key: 'videos',
    main: 'https://odysee.com/$/rss/@{name}:{claimId}',
    aliases: [
      // The same feed with the claim ID as its own path segment.
      'https://odysee.com/$/rss/@{name}/{claimId}',
    ],
  },
])

const pages = pageRows([
  { key: 'channel', main: 'https://odysee.com/@{name}:{claimId}{/tail*}' },
  { key: 'channel', main: 'https://odysee.com/@{name}{/tail*}' },
])

export const odysee = {
  hosts,
  feeds: defineFeedUrls('odysee', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
