import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['velog.io', 'www.velog.io'] }

// v2.velog.io serves the same feed at `/rss/@{username}`, which the `{username}` row reads too.
// api.velog.io serves the same bytes as v2.velog.io, so its rows only claim.
const feeds = definePlatformFeeds([
  { key: 'velog:trending', main: 'https://v2.velog.io/rss', aliases: ['https://api.velog.io/rss'] },
  {
    key: 'velog:posts',
    main: 'https://v2.velog.io/rss/{username}',
    aliases: ['https://api.velog.io/rss/{username}'],
  },
])

export const velog = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
