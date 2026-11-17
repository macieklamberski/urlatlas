import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['blog.csdn.net'] }

// blog.csdn.net serves the feed of rss.csdn.net under the same path, and redirects `rss/list`
// to it.
const feeds = definePlatformFeeds([
  {
    key: 'csdn:blog',
    main: 'https://rss.csdn.net/{username}/rss/map',
    aliases: [
      'https://blog.csdn.net/{username}/rss/map',
      'https://blog.csdn.net/{username}/rss/list',
    ],
  },
])

export const csdn = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
