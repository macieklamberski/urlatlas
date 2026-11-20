import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['blog.aladin.co.kr'] }

const feeds = defineFeedUrls('aladin', [
  {
    key: 'category',
    main: 'https://blog.aladin.co.kr/{username}/category/{categoryId}/rss',
  },
  { key: 'posts', main: 'https://blog.aladin.co.kr/{username}/rss' },
])

export const aladin = {
  hosts,
  feeds,
} satisfies Platform
