import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const feeds = defineFeedUrls('megaphone', [
  { key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' },
])

export const megaphone = {
  feeds,
} satisfies Platform
