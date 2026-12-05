import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player reads `id` as an episode only beside `epmode`, and as a player id without it. Every
// real carrier writes `epmode=true`.
const embeds = pageRows([
  { key: 'episode', main: 'https://player.podetize.com/?id={episodeId}&epmode=true' },
])

// A player keeps no parameter its rows do not name.
const embedOptions = { isQueryKept: false }

export const podetize = /* @__PURE__ */ defineTable(embeds, embedOptions)
