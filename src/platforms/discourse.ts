import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['discourse.group', 'trydiscourse.com'] }

// A topic id is digits.
const checks = { topicId: digitsRegex }

// The feeds of a forum from its root, which a platform subdomain serves from and an install on its
// own domain can put under a sub-path its markup names.
const feeds = feedRows([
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
])

const pages = pageRows([])

export const discourse = {
  hosts,
  feeds: defineFeedUrls('discourse', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
