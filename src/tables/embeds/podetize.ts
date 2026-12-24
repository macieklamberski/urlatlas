import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player reads `id` as an episode only beside `epmode`, and as a player id without it. Every
// real carrier writes `epmode=true`.
const embeds = embedRows([
  { key: 'episode', main: 'https://player.podetize.com/?id={episodeId}&epmode=true' },
])

const embedOptions = { isQueryKept: false }

export const podetize = defineEmbedUrls(embeds, embedOptions)
