import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

// NetCrew CMS runs on each site's own domain and is known only by its page marker, so the table
// only builds. The list id names the format, `10` for RSS 1.0 and `20` for RSS 2.0, and an install
// serves one of the two, so both are spellings of one feed.
const feeds = definePlatformFeeds([
  { key: 'netcrew:updates', template: '{root}/rss/10/list1.xml' },
  { key: 'netcrew:updates', template: '{root}/rss/20/list1.xml', isAlias: true },
])

export const netcrew = {
  feeds,
} satisfies Platform
