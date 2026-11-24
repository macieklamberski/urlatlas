import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

// An episode id is capital letters, then digits.
const episodeIdRegex = /^[A-Z]+\d+$/

// A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
const feedChecks = { showId: wordOrHyphenRegex, episodeId: episodeIdRegex }
const pageChecks = feedChecks

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' }])

// The playlist embed names its show in `p`. The episode player names its episode in `e` or in its
// path.
const pages = pageRows([
  { key: 'playlist', main: 'https://playlist.megaphone.fm{/tail*}?p={showId}' },
  { key: 'episode', main: 'https://player.megaphone.fm{/tail*}?e={episodeId}' },
  { key: 'episode', main: 'https://player.megaphone.fm/{episodeId}' },
])

export const megaphone = {
  feeds: defineFeedUrls('megaphone', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { checks: pageChecks }),
} satisfies Platform
