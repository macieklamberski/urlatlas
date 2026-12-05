import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player is `/share/{id}`, and the apex answers 301 onto www. The id is case-sensitive:
// another casing names another spot or none. The spot's page `/ad/{id}/{slug}` names the same
// spot, and answers 302 to its own slug for any other. The route answers 404 in capitals and with
// a trailing slash.
const embeds = pageRows([
  {
    key: 'spot',
    main: 'https://www.ispot.tv/share/{id}',
    aliases: ['https://www.ispot.tv/ad/{id}/{slug}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true },
}

export const ispot = /* @__PURE__ */ defineTable(embeds, embedOptions)
