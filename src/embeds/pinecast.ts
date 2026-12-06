import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// The player answers 404 for its route word in capitals and 301 from a trailing slash, so the
// main URL writes the route in lowercase with no slash.
const embeds = urlRows([{ key: 'episode', main: 'https://pinecast.com/player/{episodeId}' }])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const pinecast = defineTable(embeds, embedOptions)
