import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A business site runs on its own domain, so the table only builds its feeds.
const feeds = defineFeedUrls('exporters-india', [
  { key: 'products', main: '{root}/products.rss' },
  { key: 'services', main: '{root}/services.rss' },
])

export const exportersIndia = {
  feeds,
} satisfies Platform
