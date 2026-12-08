import { isHostname } from 'trousse'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { dropMalformedHost } from '../utils/urls.js'

// The domain of a remote channel is the host its feed is fetched from.
const checks = { domain: isHostname }

// A pod is self-hosted on any domain, so the table only builds its feed. v2 answers 404 on some
// instances that still serve v1.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/api/v1/channels/{channel}/rss' },
  // A remote channel has its feed on its own instance, which the page names by host alone and
  // which serves the feed over https.
  { key: 'channel', main: 'https://{instance}/api/v1/channels/{channel}/rss', isBuildOnly: true },
])

// A remote channel is written in the fediverse form, `@{name}@{domain}`, or without the leading
// `@`, and has its feed on its own instance only, so its domain is the host of the feed.
const pages = urlRows([
  { key: 'remote-channel', main: '{scheme}://{host}/channels/@{name}@{domain}{/tail*}' },
  { key: 'remote-channel', main: '{scheme}://{host}/channels/{name}@{domain}{/tail*}' },
  { key: 'channel', main: '{scheme}://{host}/channels/{channel}{/tail*}' },
])

export const funkwhale = definePlatform({
  feeds: withFeedBuildHooks(defineFeedUrls('funkwhale', feeds), {
    values: dropMalformedHost('instance'),
  }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
})
