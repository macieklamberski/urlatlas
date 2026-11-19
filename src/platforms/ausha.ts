import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['podcast.ausha.co', 'smartlink.ausha.co'] }

const feeds = defineFeedUrls('ausha', [{ key: 'podcast', main: 'https://feed.ausha.co/{feedId}' }])

export const ausha = {
  hosts,
  feeds,
} satisfies Platform
