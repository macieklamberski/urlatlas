import { definePlatformFeeds } from '../feeds.js'
import type { Platform } from '../types.js'

// Misskey is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = definePlatformFeeds([
  { key: 'misskey:posts', template: '{root}/@{username}.atom', format: 'atom' },
  { key: 'misskey:posts', template: '{root}/@{username}.rss', format: 'rss' },
  { key: 'misskey:posts', template: '{root}/@{username}.json', format: 'json' },
])

export const misskey = {
  feeds,
} satisfies Platform
