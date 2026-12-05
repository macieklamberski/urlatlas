import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player and the video page answer 301 from the apex and from a trailing slash, and read their
// route words in any case. `t` is the position the player starts at. The video page names the same
// video.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.namasha.com/embed/{id}{?t}',
    aliases: ['https://www.namasha.com/v/{id}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const namasha = /* @__PURE__ */ defineTable(embeds, embedOptions)
