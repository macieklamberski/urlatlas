import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['neocities.org']
const hosts = ['neocities.org', 'www.neocities.org']

const feeds = definePlatformFeeds([
  { key: 'neocities:updates', template: 'https://neocities.org/site/{username}.rss' },
])

export const neocities = {
  tenantDomains,
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
