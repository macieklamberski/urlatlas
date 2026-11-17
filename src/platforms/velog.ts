import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['velog.io', 'www.velog.io']

// v2.velog.io serves the same feed at `/rss/@{username}`, which the `{username}` row reads too.
// api.velog.io serves the same bytes as v2.velog.io, so its rows only claim.
const feeds = definePlatformFeeds([
  { key: 'velog:trending', template: 'https://v2.velog.io/rss' },
  { key: 'velog:trending', template: 'https://api.velog.io/rss', isAlias: true },
  { key: 'velog:posts', template: 'https://v2.velog.io/rss/{username}' },
  { key: 'velog:posts', template: 'https://api.velog.io/rss/{username}', isAlias: true },
])

export const velog = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
