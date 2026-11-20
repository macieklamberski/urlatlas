import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A pod is self-hosted on any domain, so the table only builds its feed. v2 answers 404 on some
// instances that still serve v1.
const feeds = defineFeedUrls('funkwhale', [
  { key: 'channel', main: '{root}/api/v1/channels/{channel}/rss' },
])

export const funkwhale = {
  feeds,
} satisfies Platform
