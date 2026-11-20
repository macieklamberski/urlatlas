import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['ch.nicovideo.jp'] }

const feeds = defineFeedUrls('niconico', [
  { key: 'videos', main: 'https://ch.nicovideo.jp/{channel}/video?rss=2.0' },
  { key: 'live', main: 'https://ch.nicovideo.jp/{channel}/live?rss=2.0' },
  { key: 'blog', main: 'https://ch.nicovideo.jp/{channel}/blomaga/nico/feed' },
])

export const niconico = {
  hosts,
  feeds,
} satisfies Platform
