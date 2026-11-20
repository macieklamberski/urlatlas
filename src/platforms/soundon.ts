import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { hexOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['player.soundon.fm'] }

const feeds = [
  { key: 'podcast', main: 'https://feeds.soundon.fm/podcasts/{podcastId}.xml' },
] as const

// The embed player names the podcast in its query. A podcast id is hex digits and hyphens.
const pages = [
  {
    key: 'podcast',
    main: 'https://player.soundon.fm/p/{podcastId}/{*}',
    aliases: ['https://player.soundon.fm/embed?podcast={podcastId}'],
    checks: { podcastId: hexOrHyphenRegex },
  },
] as const

export const soundon = {
  hosts,
  feeds: defineFeedUrls('soundon', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
