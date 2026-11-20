import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['bsky.app', 'deer.social', 'main.bsky.dev'] }

// web-cdn.bsky.app and main.bsky.dev serve the same app and the same feeds under the same paths.
// main.bsky.dev links each post on main.bsky.dev.
const feeds = [
  {
    key: 'posts',
    main: 'https://bsky.app/profile/{handle}/rss',
    aliases: ['https://web-cdn.bsky.app/profile/{handle}/rss'],
  },
  { key: 'posts', main: 'https://main.bsky.dev/profile/{handle}/rss' },
] as const

const pages = [] as const

export const bluesky = {
  hosts,
  feeds: defineFeedUrls('bluesky', feeds),
  pages: defineUrls(pages),
} satisfies Platform
