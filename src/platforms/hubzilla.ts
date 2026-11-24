import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A hub is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([{ key: 'channel', main: '{root}/feed/{channel}' }])

// A channel sits under `/channel/`, `/feed/`, `/profile/` or `/@` at the site's root.
const pages = pageRows([
  { key: 'channel', main: '{root}/channel/{channel}/{*}' },
  { key: 'channel', main: '{root}/feed/{channel}/{*}' },
  { key: 'channel', main: '{root}/profile/{channel}/{*}' },
  { key: 'channel', main: '{root}/@{channel}/{*}' },
])

export const hubzilla = {
  feeds: defineFeedUrls('hubzilla', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
