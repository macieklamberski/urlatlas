import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

// An instance is known only by its headers, so its feeds are built on the page's origin and
// claimed on no host.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}' },
  {
    key: 'channel-podcast',
    main: '{scheme}://{host}/feeds/podcast/videos.xml?videoChannelId={channelId}',
  },
  { key: 'account', main: '{scheme}://{host}/feeds/videos.xml?accountName={name}' },
  { key: 'instance', main: '{scheme}://{host}/feeds/videos.xml' },
])

// A channel and an account each have a short path and a long one. Every other page is the
// instance's.
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/c/{name}{/tail*}',
    aliases: ['{scheme}://{host}/video-channels/{name}{/tail*}'],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/a/{name}{/tail*}',
    aliases: ['{scheme}://{host}/accounts/{name}{/tail*}'],
  },
  { key: 'instance', main: '{scheme}://{host}{/tail*}' },
])

export const peertube = definePlatform({
  feeds: defineFeedUrls('peertube', feeds),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
})
