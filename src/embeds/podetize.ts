import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// The player reads `id` as an episode only beside `epmode`, and as a player id without it. Every
// real carrier writes `epmode=true`.
const embeds = urlRows([
  { key: 'episode', main: 'https://player.podetize.com/?id={episodeId}&epmode=true' },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = { isQueryKept: false }

export const podetize = defineTable(embeds, embedOptions)
