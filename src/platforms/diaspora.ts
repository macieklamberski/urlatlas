import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A pod runs on its own domain and is known only by its marker, so its feed is built here but not
// claimed.
const feeds = defineFeedUrls('diaspora', [{ key: 'posts', main: '{root}/public/{username}.atom' }])

export const diaspora = {
  feeds,
} satisfies Platform
