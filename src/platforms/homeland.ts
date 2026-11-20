import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A forum is self-hosted on any domain, so the table only builds its feeds.
const feeds = defineFeedUrls('homeland', [
  { key: 'node', main: '{root}/topics/node{node}/feed' },
  { key: 'topics', main: '{root}/topics/feed' },
])

export const homeland = {
  feeds,
} satisfies Platform
