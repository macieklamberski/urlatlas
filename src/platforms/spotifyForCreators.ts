import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['creators.spotify.com'] }

// A station id starts with a hex digit, and a word in its place answers 404.
const stationIdRegex = /^[\da-f].*$/i

const checks = { stationId: stationIdRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://anchor.fm/s/{stationId}/podcast/rss' }])

// A show's page and its episodes sit under the show's slug, on either path.
const pages = pageRows([
  {
    key: 'show',
    main: 'https://creators.spotify.com/pod/show/{show}/{*}',
    aliases: ['https://creators.spotify.com/pod/profile/{show}/{*}'],
  },
])

export const spotifyForCreators = {
  hosts,
  feeds: defineFeedUrls('spotify-for-creators', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
