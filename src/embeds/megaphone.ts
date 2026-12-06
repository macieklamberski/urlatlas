import { defineTable } from 'urlmason'
import { checks } from '../platforms/megaphone.js'
import { urlRows } from '../utils/rows.js'

// The playlist host plays an episode named in `e` and a show named in `p`, from where it starts.
// The legacy player plays an episode named in `e` or in its path.
const embeds = urlRows([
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

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const megaphone = /* @__PURE__ */ defineTable(embeds, embedOptions)
