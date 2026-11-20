import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['transistor.fm'] }

const feeds = defineFeedUrls('transistor', [
  { key: 'podcast', main: 'https://feeds.transistor.fm/{slug}' },
])

export const transistor = {
  hosts,
  feeds,
} satisfies Platform
