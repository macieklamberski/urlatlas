import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

// An instance is known only by its headers, so its feeds are built on the page's origin and
// claimed on no host.
const feeds = feedRows([
  { key: 'channel', main: '{root}/feeds/videos.xml?videoChannelName={name}' },
  {
    key: 'channel-podcast',
    main: '{root}/feeds/podcast/videos.xml?videoChannelId={channelId}',
  },
  { key: 'account', main: '{root}/feeds/videos.xml?accountName={name}' },
  { key: 'instance', main: '{root}/feeds/videos.xml' },
])

const pages = pageRows([])

export const peertube = {
  feeds: defineFeedUrls('peertube', feeds),
  pages: defineUrls(pages),
} satisfies Platform
