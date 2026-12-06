import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The uid is `{id}-{slug}`, and both halves pick the item: a wrong slug answers 404. The route
// word answers 404 in capitals, and a trailing slash serves the same player. The retired
// `magic.piktochart.com` answers 301 to the player.
const embeds = urlRows([
  {
    key: 'infographic',
    main: 'https://create.piktochart.com/embed/{uid}',
    aliases: ['https://magic.piktochart.com/embed/{uid}'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const piktochart = /* @__PURE__ */ defineTable(embeds, embedOptions)
