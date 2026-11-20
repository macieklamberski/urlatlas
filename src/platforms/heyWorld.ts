import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['world.hey.com'] }

const feeds = [{ key: 'blog', main: 'https://world.hey.com/{username}/feed.atom' }] as const

const pages = [] as const

export const heyWorld = {
  hosts,
  feeds: defineFeedUrls('hey-world', feeds),
  pages: defineUrls(pages),
} satisfies Platform
