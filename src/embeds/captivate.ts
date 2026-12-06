import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { uuidRegex } from '../utils/urls.js'

const checks = { id: uuidRegex }

// The player lives on player.captivate.fm, which is no show, by a route word and a uuid. A trailing
// slash serves the same player.
const embeds = urlRows([
  { key: 'episode', main: 'https://player.captivate.fm/episode/{id}' },
  { key: 'show', main: 'https://player.captivate.fm/show/{id}' },
])

export const captivate = defineTable(embeds, {
  checks,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
})
