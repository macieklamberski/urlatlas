import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['feeds.feedburner.com', 'feeds2.feedburner.com', 'feedproxy.google.com'] }

// The two older hosts serve the same feeds as feeds.feedburner.com. A feed answers on http and
// on https alike, so the scheme stays the URL's own.
const feeds = defineFeedUrls(
  'feedburner',
  [
    {
      key: 'feed',
      main: '{scheme}://feeds.feedburner.com/{path*}',
      aliases: [
        '{scheme}://feeds2.feedburner.com/{path*}',
        '{scheme}://feedproxy.google.com/{path*}',
      ],
    },
  ],
  // FeedBurner reads no parameter of a feed URL, so every one is dropped.
  { keptParams: [] },
)

export const feedburner = {
  hosts,
  feeds,
} satisfies Platform
