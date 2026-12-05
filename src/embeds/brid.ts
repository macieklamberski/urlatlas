import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The iframe player plays a video under a player of the partner's, and a retired player falls back
// to the partner's current one. It answers the same page over http and from a trailing slash, and
// 404 to its route words in capitals.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://services.brid.tv/services/iframe/video/{id}/{player}',
    aliases: ['{scheme}://services.brid.tv/services/iframe/video/{id}/{player}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const brid = /* @__PURE__ */ defineTable(embeds, embedOptions)
