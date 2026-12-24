import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = {
  exact: ['feeds.megaphone.fm', 'playlist.megaphone.fm', 'player.megaphone.fm'],
}

// An episode id is capital letters, then digits.
const episodeIdRegex = /^[A-Z]+\d+$/

// A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
export const checks = { showId: wordOrHyphenRegex, episodeId: episodeIdRegex }

// The playlist embed names its show in `p`. The episode player names its episode in `e` or in its
// path.
const pages = urlRows([
  { key: 'playlist', main: '{scheme}://playlist.megaphone.fm{/tail*}?p={showId}' },
  { key: 'episode', main: '{scheme}://player.megaphone.fm{/tail*}?e={episodeId}' },
  { key: 'episode', main: '{scheme}://player.megaphone.fm/{episodeId}' },
])

export const megaphone = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
