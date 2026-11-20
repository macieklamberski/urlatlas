import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['mypaper.pchome.com.tw', 'mypaper.m.pchome.com.tw'] }

const feeds = defineFeedUrls('pchome', [
  { key: 'category', main: 'https://mypaper.pchome.com.tw/{username}/rss?cid={category}' },
  { key: 'posts', main: 'https://mypaper.pchome.com.tw/{username}/rss' },
])

export const pchome = {
  hosts,
  feeds,
} satisfies Platform
