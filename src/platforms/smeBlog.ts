import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['blog.sme.sk'] }

const feeds = defineFeedUrls('sme-blog', [
  { key: 'site', main: 'https://blog.sme.sk/rss' },
  { key: 'posts', main: 'https://blog.sme.sk/{username}/rss' },
])

export const smeBlog = {
  hosts,
  feeds,
} satisfies Platform
