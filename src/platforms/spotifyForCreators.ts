import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['creators.spotify.com'] }

// A station id starts with a hex digit, and a word in its place answers 404.
const stationIdRegex = /^[\da-f].*$/i

const checks = { stationId: stationIdRegex }

const feeds = [{ key: 'podcast', main: 'https://anchor.fm/s/{stationId}/podcast/rss' }] as const

const pages = [] as const

export const spotifyForCreators = {
  hosts,
  feeds: defineFeedUrls('spotify-for-creators', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
