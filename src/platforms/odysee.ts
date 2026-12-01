import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

const hosts = { exact: ['odysee.com', 'www.odysee.com'] }

// A colon ends a channel name, so `@alice:5:6` is no channel `alice:5`.
const nameRegex = /^[^/:]+$/
// A claim ID is hex, whole or cut to its first characters.
const checks = { name: nameRegex, claimId: hexRegex }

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

export const odyseeFeeds = defineFeedUrls('odysee', feeds, { checks })

export const odyseePages = definePageUrls(pages, { checks })

export const odysee = definePlatform({
  hosts,
  feeds: odyseeFeeds,
  pages: odyseePages,
})
