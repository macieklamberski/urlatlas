import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The player is `/videos/{id}/iframe`, and the route without `/iframe` refuses framing. The older
// snippet's loader script names the same video.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://embed.mediavine.com/videos/{id}/iframe',
    aliases: ['https://video.mediavine.com/videos/{id}.js'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
}

export const mediavine = /* @__PURE__ */ defineTable(embeds, embedOptions)
