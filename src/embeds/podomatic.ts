import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A podcast and an episode are named by numeric ids. `episode_id=latest` plays the podcast alone.
const checks = { id: digitsRegex, podcastId: digitsRegex, episodeId: digitsRegex }

// The html5 player names an episode or a podcast in its path. The player Podomatic's snippet
// writes today names the podcast in its path and one episode of it in `episode_id`.
const embeds = urlRows([
  { key: 'episode', main: 'https://podomatic.com/embed/html5/episode/{id}' },
  { key: 'podcast', main: 'https://podomatic.com/embed/html5/podcast/{id}' },
  {
    key: 'episode',
    main: 'https://podomatic.com/embed/v2/podcast/{podcastId}?episode_id={episodeId}',
  },
  { key: 'podcast', main: 'https://podomatic.com/embed/v2/podcast/{podcastId}' },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podomatic = /* @__PURE__ */ defineTable(embeds, embedOptions)
