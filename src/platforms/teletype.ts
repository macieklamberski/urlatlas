import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['teletype.in'] }

const feeds = defineFeedUrls('teletype', [
  { key: 'posts', main: 'https://teletype.in/rss/{username}', format: 'rss' },
  { key: 'posts', main: 'https://teletype.in/atom/{username}', format: 'atom' },
])

export const teletype = {
  hosts,
  feeds,
} satisfies Platform
