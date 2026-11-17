import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['neocities.org', 'www.neocities.org'], tenants: ['neocities.org'] }

const feeds = defineFeedUrls('neocities', [
  { key: 'updates', main: 'https://neocities.org/site/{username}.rss' },
])

export const neocities = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
