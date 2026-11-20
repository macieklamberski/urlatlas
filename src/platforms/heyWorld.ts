import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['world.hey.com'] }

const feeds = defineFeedUrls('hey-world', [
  { key: 'blog', main: 'https://world.hey.com/{username}/feed.atom' },
])

export const heyWorld = {
  hosts,
  feeds,
} satisfies Platform
