import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// A guide id is its kind letter, `s` for a station, `p` for a program and `t` for a topic, then
// digits. The letter is lowercase in every player URL, and the guide API reads a capital one as the
// same item.
const guideIdRegex = /^[a-z]\d+$/

const checks = { guideId: guideIdRegex }

// The player answers the same page for any guide id, over http too.
const embeds = pageRows([{ key: 'player', main: 'https://tunein.com/embed/player/{guideId}/' }])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const tunein = /* @__PURE__ */ defineTable(embeds, embedOptions)
