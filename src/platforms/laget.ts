import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['laget.se', 'www.laget.se']
const tenantDomains = ['laget.se']

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = definePlatformFeeds(
  [
    { key: 'laget:news', template: 'https://www.laget.se/{team}/Home/NewsRss' },
    { key: 'laget:news', template: '{scheme}://{host}/Home/NewsRss', isBuildOnly: true },
  ],
  { hosts },
)

export const laget = {
  hosts,
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
