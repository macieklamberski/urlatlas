import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['dev.to', 'www.dev.to'] }

// An owner, a user or an organization, is named in letters, digits, underscores and hyphens.
const ownerRegex = /^[a-z0-9_-]+$/i

// `/feed/latest` reads before `/feed/{owner}`, so a user named latest reads as the latest feed.
// `/rss` serves the same channel as `/feed`, which the page links, so its row only claims.
const feeds = defineFeedUrls(
  'devto',
  [
    { key: 'community', main: 'https://dev.to/feed', aliases: ['https://dev.to/rss'] },
    { key: 'latest', main: 'https://dev.to/feed/latest' },
    { key: 'tag', main: 'https://dev.to/feed/tag/{tag}' },
    { key: 'posts', main: 'https://dev.to/feed/{owner}' },
  ],
  {
    checks: { owner: ownerRegex },
  },
)

export const devto = {
  hosts,
  feeds,
} satisfies Platform
