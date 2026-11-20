import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// An install runs on its own domain, under the root its stylesheet names, and is known only by its
// marker, so its feed is built here but not claimed.
const feeds = defineFeedUrls('castopod', [{ key: 'podcast', main: '{root}/@{handle}/feed.xml' }])

export const castopod = {
  feeds,
} satisfies Platform
