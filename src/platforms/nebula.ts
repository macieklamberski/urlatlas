import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['nebula.tv', 'www.nebula.tv'] }

// The landing pages of the site, which name no channel.
const globalPaths = ['videos', 'explore']

const isChannelSlug = (value: string): boolean => {
  return !isAnyOf(value, globalPaths)
}

const checks = { slug: isChannelSlug }

// Originals is also a category, so its row comes before the category row that would read it.
const feeds = [
  { key: 'videos', main: 'https://rss.nebula.app/video/channels/{slug}.rss' },
  { key: 'videos-plus', main: 'https://rss.nebula.app/video/channels/{slug}.rss?plus=true' },
  { key: 'originals', main: 'https://rss.nebula.app/video/categories/originals.rss' },
  { key: 'category', main: 'https://rss.nebula.app/video/categories/{category}.rss' },
  {
    key: 'category-plus',
    main: 'https://rss.nebula.app/video/categories/{category}.rss?plus=true',
  },
  { key: 'videos-all', main: 'https://rss.nebula.app/video.rss' },
  { key: 'videos-all-plus', main: 'https://rss.nebula.app/video.rss?plus=true' },
  { key: 'channels', main: 'https://rss.nebula.app/video/channels.rss' },
] as const

const pages = [] as const

export const nebula = {
  hosts,
  feeds: defineFeedUrls('nebula', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
