import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['feeds.megaphone.fm', 'playlist.megaphone.fm', 'player.megaphone.fm'] }

// An episode id is capital letters, then digits.
const episodeIdRegex = /^[A-Z]+\d+$/

// A show id is word characters and hyphens. The feeds host also serves files, as robots.txt.
const checks = { showId: wordOrHyphenRegex, episodeId: episodeIdRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.megaphone.fm/{showId}' }])

// The playlist embed names its show in `p`. The episode player names its episode in `e` or in its
// path.
const pages = pageRows([
  { key: 'playlist', main: 'https://playlist.megaphone.fm{/tail*}?p={showId}' },
  { key: 'episode', main: 'https://player.megaphone.fm{/tail*}?e={episodeId}' },
  { key: 'episode', main: 'https://player.megaphone.fm/{episodeId}' },
])

// The playlist host plays an episode named in `e` and a show named in `p`, from where it starts.
// The legacy player plays an episode named in `e` or in its path.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://playlist.megaphone.fm/?e={episodeId}{&start}',
    aliases: [
      'https://player.megaphone.fm/?e={episodeId}{&start}',
      'https://player.megaphone.fm/{episodeId}{?start}',
    ],
  },
  { key: 'playlist', main: 'https://playlist.megaphone.fm/?p={showId}{&start}' },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const megaphone = definePlatform({
  hosts,
  feeds: defineFeedUrls('megaphone', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, {
    checks,
    lenient: { textCase: true, trailingSlash: true },
  }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
