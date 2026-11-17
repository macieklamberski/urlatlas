import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// Misskey is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = defineFeedUrls('misskey', [
  { key: 'posts', main: '{root}/@{username}.atom', format: 'atom' },
  { key: 'posts', main: '{root}/@{username}.rss', format: 'rss' },
  { key: 'posts', main: '{root}/@{username}.json', format: 'json' },
])

export const misskey = {
  feeds,
} satisfies Platform
