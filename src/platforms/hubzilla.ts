import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A hub is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([{ key: 'channel', main: '{scheme}://{host}{/base*}/feed/{channel}' }])

// A channel sits under `/channel/`, `/feed/`, `/profile/` or `/@` at the site's root.
const pages = pageRows([
  { key: 'channel', main: '{scheme}://{host}{/base*}/channel/{channel}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}{/base*}/feed/{channel}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}{/base*}/profile/{channel}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}{/base*}/@{channel}{/tail*}' },
])

export const hubzillaFeeds = defineFeedUrls('hubzilla', feeds, { lenient: { trailingSlash: true } })

export const hubzillaPages = definePageUrls(pages)

export const hubzilla = definePlatform({
  feeds: hubzillaFeeds,
  pages: hubzillaPages,
})
