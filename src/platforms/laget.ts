import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['laget.se', 'www.laget.se'], tenants: ['laget.se'] }

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = definePlatformFeeds(
  [
    { key: 'laget:news', main: 'https://www.laget.se/{team}/Home/NewsRss' },
    { key: 'laget:news', main: '{scheme}://{host}/Home/NewsRss', isBuildOnly: true },
  ],
  { hosts: { exact: hosts.exact } },
)

export const laget = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
