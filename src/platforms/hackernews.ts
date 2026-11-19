import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['news.ycombinator.com'] }

const feeds = defineFeedUrls('hackernews', [
  { key: 'front', main: 'https://news.ycombinator.com/rss' },
  { key: 'show', main: 'https://news.ycombinator.com/showrss' },
  // The front page ranking at 300 stories, against 30 in `/rss`.
  { key: 'front-full', main: 'https://news.ycombinator.com/bigrss' },
])

export const hackernews = {
  hosts,
  feeds,
} satisfies Platform
