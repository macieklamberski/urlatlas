import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['listed.to', 'www.listed.to'] }

// Listed serves the same feed at `/feed` and, by numeric author id, at `/authors/{id}/feed`.
const feeds = defineFeedUrls('listed', [
  {
    key: 'blog',
    main: 'https://listed.to/@{username}/feed.rss',
    aliases: ['https://listed.to/@{username}/feed', 'https://listed.to/authors/{id}/feed'],
  },
])

export const listed = {
  hosts,
  feeds,
} satisfies Platform
