import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['ch.nicovideo.jp'] }

const feeds = [
  { key: 'videos', main: 'https://ch.nicovideo.jp/{channel}/video?rss=2.0' },
  { key: 'live', main: 'https://ch.nicovideo.jp/{channel}/live?rss=2.0' },
  { key: 'blog', main: 'https://ch.nicovideo.jp/{channel}/blomaga/nico/feed' },
] as const

const pages = [] as const

export const niconico = {
  hosts,
  feeds: defineFeedUrls('niconico', feeds),
  pages: defineUrls(pages),
} satisfies Platform
