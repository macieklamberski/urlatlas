import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A pod is self-hosted on any domain, so the table only builds its feed. v2 answers 404 on some
// instances that still serve v1.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/api/v1/channels/{channel}/rss' },
])

// A remote channel is written in the fediverse form, `@{name}@{domain}`, or without the leading
// `@`, and has its feed on its own instance only, so its domain is the host of the feed.
const pages = pageRows([
  { key: 'remote-channel', main: '{scheme}://{host}/channels/@{name}@{domain}{/tail*}' },
  { key: 'remote-channel', main: '{scheme}://{host}/channels/{name}@{domain}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}/channels/{channel}{/tail*}' },
])

export const funkwhaleFeeds = defineFeedUrls('funkwhale', feeds)

export const funkwhalePages = definePageUrls(pages)

export const funkwhale = definePlatform({
  feeds: funkwhaleFeeds,
  pages: funkwhalePages,
})
