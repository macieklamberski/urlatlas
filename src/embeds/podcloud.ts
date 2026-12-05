import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The player of a show answers 302 to the player of its latest episode. A show's and an episode's
// page name the same show and episode. The player reads every segment after `player` as an option,
// and `guid:` and `playlist:` among them pick another item, so a player with options stays
// unread.
const embeds = urlRows([
  {
    key: 'episode',
    main: 'https://podcloud.fr/podcast/{show}/episode/{episode}/player',
    aliases: ['https://podcloud.fr/podcast/{show}/episode/{episode}'],
  },
  {
    key: 'podcast',
    main: 'https://podcloud.fr/podcast/{show}/player',
    aliases: ['https://podcloud.fr/podcast/{show}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podcloud = /* @__PURE__ */ defineTable(embeds, embedOptions)
