import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

// An episode id is capital letters, then digits.
const episodeIdRegex = /^[A-Z]+\d+$/

// A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
const checks = { showId: wordOrHyphenRegex, episodeId: episodeIdRegex }

const feeds = [{ key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' }] as const

// The playlist embed names its show in `p`. The episode player names its episode in `e` or in its
// path.
const pages = [
  { key: 'playlist', main: 'https://playlist.megaphone.fm/{*}?p={showId}' },
  { key: 'episode', main: 'https://player.megaphone.fm/{*}?e={episodeId}' },
  { key: 'episode', main: 'https://player.megaphone.fm/{episodeId}' },
] as const

export const megaphone = {
  feeds: defineFeedUrls('megaphone', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
