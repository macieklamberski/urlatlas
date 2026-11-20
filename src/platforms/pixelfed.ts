import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = defineFeedUrls('pixelfed', [{ key: 'posts', main: '{root}/users/{username}.atom' }])

export const pixelfed = {
  feeds,
} satisfies Platform
