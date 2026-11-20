import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['player.soundon.fm'] }

const feeds = [
  { key: 'podcast', main: 'https://feeds.soundon.fm/podcasts/{podcastId}.xml' },
] as const

const pages = [] as const

export const soundon = {
  hosts,
  feeds: defineFeedUrls('soundon', feeds),
  pages: defineUrls(pages),
} satisfies Platform
