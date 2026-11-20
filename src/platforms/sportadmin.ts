import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['web.sportadmin.se'] }

const feeds = defineFeedUrls(
  'sportadmin',
  [
    { key: 'team', main: '{scheme}://{host}/rss/?SID={sectionId}' },
    { key: 'news', main: '{scheme}://{host}/rss/' },
  ],
  { hosts: { tenants: hosts.tenants } },
)

export const sportadmin = {
  hosts,
  feeds,
} satisfies Platform
