import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['bitchute.com', 'www.bitchute.com', 'old.bitchute.com'] }

// A channel page links no feed. The www feed redirects to api.bitchute.com, the spelling feeds are
// stored at, so the table reads both and builds the api one. old.bitchute.com serves the same
// items, but links each one on old.bitchute.com.
const feeds = definePlatformFeeds([
  {
    key: 'bitchute:channel',
    main: 'https://api.bitchute.com/feeds/rss/channel/{channel}/',
    aliases: ['https://www.bitchute.com/feeds/rss/channel/{channel}/'],
  },
  { key: 'bitchute:channel', main: 'https://old.bitchute.com/feeds/rss/channel/{channel}/' },
])

export const bitchute = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
