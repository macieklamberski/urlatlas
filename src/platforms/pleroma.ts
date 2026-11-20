import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = defineFeedUrls('pleroma', [
  { key: 'posts', main: '{root}/users/{username}/feed.atom', format: 'atom' },
  { key: 'posts', main: '{root}/users/{username}/feed.rss', format: 'rss' },
])

export const pleroma = {
  feeds,
} satisfies Platform
