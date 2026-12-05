import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player answers 200 for any `p` and plays another post's video for an unknown one. The apex
// and `/embed?p=` answer 301 onto the player. The route word and the query name in another case
// answer 404 and 405.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.megatv.com/embed/?p={id}',
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const megatv = /* @__PURE__ */ defineTable(embeds, embedOptions)
