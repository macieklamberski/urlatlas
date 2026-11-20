import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['serve.podhome.fm'] }

const feeds = defineFeedUrls('podhome', [
  { key: 'podcast', main: 'https://serve.podhome.fm/rss/{feedId}' },
])

export const podhome = {
  hosts,
  feeds,
} satisfies Platform
