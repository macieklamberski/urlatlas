import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// An instance of any domain is known only by its marker, so its feed is built here but not
// claimed. The root holds the sub-path the instance is mounted under.
const feeds = defineFeedUrls('snac', [{ key: 'posts', main: '{root}/{user}.rss' }])

export const snac = {
  feeds,
} satisfies Platform
