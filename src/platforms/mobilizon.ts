import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// Mobilizon is self-hosted and known only by its page marker, so nothing in a feed URL names it
// and the table only builds.
const feeds = defineFeedUrls('mobilizon', [
  { key: 'group', main: '{root}/@{group}/feed/atom' },
  { key: 'instance', main: '{root}/feed/instance/atom' },
])

export const mobilizon = {
  feeds,
} satisfies Platform
