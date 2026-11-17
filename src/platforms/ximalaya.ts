import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['www.ximalaya.com', 'ximalaya.com'] }

const feeds = defineFeedUrls('ximalaya', [
  { key: 'album', main: 'https://www.ximalaya.com/album/{albumId}.xml' },
])

export const ximalaya = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
