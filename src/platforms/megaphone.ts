import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['feeds.megaphone.fm', 'playlist.megaphone.fm', 'player.megaphone.fm'] }

// An episode id is capital letters, then digits.
const episodeIdRegex = /^[A-Z]+\d+$/

// A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
export const checks = { showId: wordOrHyphenRegex, episodeId: episodeIdRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' }])

// The playlist embed names its show in `p`. The episode player names its episode in `e` or in its
// path.
const pages = urlRows([
  { key: 'playlist', main: 'https://playlist.megaphone.fm{/tail*}?p={showId}' },
  { key: 'episode', main: 'https://player.megaphone.fm{/tail*}?e={episodeId}' },
  { key: 'episode', main: 'https://player.megaphone.fm/{episodeId}' },
])

export const megaphone = definePlatform({
  hosts,
  feeds: defineFeedUrls('megaphone', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, {
    checks,
    lenient: { textCase: true, trailingSlash: true },
  }),
})
