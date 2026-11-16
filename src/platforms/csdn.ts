import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['blog.csdn.net']

// blog.csdn.net serves the feed of rss.csdn.net under the same path, and redirects `rss/list`
// to it.
const feeds = definePlatformFeeds(
  [
    { key: 'csdn:blog', template: 'https://rss.csdn.net/{username}/rss/map' },
    { key: 'csdn:blog', template: '{scheme}://{host}/{username}/rss/map', isAlias: true },
    { key: 'csdn:blog', template: 'https://blog.csdn.net/{username}/rss/list', isAlias: true },
  ],
  { hosts },
)

export const csdn = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
