import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// Wakelet's embed dialog frames a collection in its `list` layout. The `grid` layout and the frame
// with no layout show the same collection, and so does the collection's page, which `www` answers
// 302 onto. The player answers 404 for its route words in capitals and behind a trailing slash.
const embeds = pageRows([
  {
    key: 'collection',
    main: 'https://embed.wakelet.com/wakes/{wakeId}/list',
    aliases: [
      'https://embed.wakelet.com/wakes/{wakeId}/{layout}',
      'https://embed.wakelet.com/wakes/{wakeId}',
      'https://wakelet.com/wake/{wakeId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true },
}

export const wakelet = /* @__PURE__ */ defineTable(embeds, embedOptions)
