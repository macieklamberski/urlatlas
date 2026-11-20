import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['news.ycombinator.com'] }

const feeds = [
  { key: 'front', main: 'https://news.ycombinator.com/rss' },
  { key: 'show', main: 'https://news.ycombinator.com/showrss' },
  // The front page ranking at 300 stories, against 30 in `/rss`.
  { key: 'front-full', main: 'https://news.ycombinator.com/bigrss' },
] as const

const pages = [
  {
    key: 'show',
    main: 'https://news.ycombinator.com/show',
    aliases: ['https://news.ycombinator.com/shownew'],
  },
  { key: 'home', main: 'https://news.ycombinator.com/{*}' },
] as const

export const hackernews = {
  hosts,
  feeds: defineFeedUrls('hackernews', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
