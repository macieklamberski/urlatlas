import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['discourse.group', 'trydiscourse.com'] }

// The feeds of a forum from its root, which a platform subdomain serves from and an install on its
// own domain can put under a sub-path its markup names.
const feeds = defineFeedUrls(
  'discourse',
  [
    { key: 'topic', main: '{root}/t/{slug}/{topicId}.rss' },
    { key: 'activity', main: '{root}/u/{username}/activity.rss' },
    { key: 'category', main: '{root}/c/{category*}.rss' },
    {
      key: 'tag',
      main: '{root}/tag/{slug}/{id}.rss',
      aliases: ['{root}/tag/{slug}.rss'],
    },
    // Removal candidate: a feed of one setting the reader picks.
    { key: 'top', main: '{root}/top.rss?period={period}' },
    { key: 'top', main: '{root}/top.rss' },
    { key: 'latest', main: '{root}/latest.rss' },
    { key: 'posts', main: '{root}/posts.rss' },
  ],
  // A topic id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { topicId: digitsRegex },
  },
)

export const discourse = {
  hosts,
  feeds,
} satisfies Platform
