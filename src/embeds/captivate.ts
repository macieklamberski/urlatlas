import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

const checks = { id: uuidRegex }

// The player lives on player.captivate.fm, which is no show, by a route word and a uuid.
const embeds = pageRows([
  { key: 'episode', main: 'https://player.captivate.fm/episode/{id}' },
  { key: 'show', main: 'https://player.captivate.fm/show/{id}' },
])

export const captivate = /* @__PURE__ */ defineTable(embeds, {
  checks,
  lenient: { hostWww: true },
})
