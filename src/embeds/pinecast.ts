import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player answers 404 for its route word in capitals and 301 from a trailing slash, so the
// main URL writes the route in lowercase with no slash.
const embeds = pageRows([{ key: 'episode', main: 'https://pinecast.com/player/{episodeId}' }])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const pinecast = /* @__PURE__ */ defineTable(embeds, embedOptions)
