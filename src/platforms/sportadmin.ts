import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['web.sportadmin.se'] }

const feeds = defineFeedUrls(
  'sportadmin',
  [
    { key: 'team', main: '{scheme}://{host}/rss/?SID={sectionId}' },
    { key: 'news', main: '{scheme}://{host}/rss/' },
  ],
  // A section id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { sectionId: digitsRegex },
  },
)

export const sportadmin = {
  hosts,
  feeds,
} satisfies Platform
