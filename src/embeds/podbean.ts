import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// An episode id is hyphen-joined runs of letters and digits, as `wyvke-1aefb6c-pb`, so the route
// words `audio` and `multi` under `/media/player/` name no episode.
const checks = { id: /^[\da-z]+(?:-[\da-z]+)+$/i }

// The legacy `/media/player/{id}` answers 301 to the v2 player of the same episode.
const embeds = urlRows([
  {
    key: 'episode',
    main: 'https://www.podbean.com/player-v2/?i={id}',
    aliases: ['https://www.podbean.com/media/player/{id}'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podbean = defineTable(embeds, embedOptions)
