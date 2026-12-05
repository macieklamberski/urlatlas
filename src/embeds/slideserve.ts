import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The bare host answers 301 onto www, and the numbered hosts serve slide images. The player
// ignores a segment behind the id. The retired Flash player named the deck's movie,
// `/video/{id}.swf`, whose id the player plays.
const embeds = pageRows([
  {
    key: 'deck',
    main: 'https://www.slideserve.com/embed/{id}',
    aliases: [
      'https://www.slideserve.com/embed/{id}/{segment}',
      'https://www.slideserve.com/player.swf?moviePath=http://www.slideserve.com/video/{id}.swf',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const slideserve = /* @__PURE__ */ defineTable(embeds, embedOptions)
