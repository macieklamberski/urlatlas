import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['laget.se', 'www.laget.se'], tenants: ['laget.se'] }

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = defineFeedUrls(
  'laget',
  [
    { key: 'news', main: 'https://www.laget.se/{team}/Home/NewsRss' },
    { key: 'news', main: '{scheme}://{host}/Home/NewsRss', isBuildOnly: true },
  ],
  { hosts: { exact: hosts.exact } },
)

export const laget = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
