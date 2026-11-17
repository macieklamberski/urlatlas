import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = { exact: ['player.soundon.fm'] }

const feeds = definePlatformFeeds([
  { key: 'soundon:podcast', main: 'https://feeds.soundon.fm/podcasts/{podcastId}.xml' },
])

export const soundon = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
