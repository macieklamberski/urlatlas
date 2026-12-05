import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player answers 200 for any player name and 404 without `playertype=synd`, and
// `cnbc_global` is the name CNBC's share snippet writes. Another account answers 404, so the
// account stays as written. A trailing slash serves the same player.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://player.cnbc.com/p/{account}/cnbc_global?playertype=synd&byGuid={id}',
    aliases: ['https://player.cnbc.com/p/{account}/{player}?byGuid={id}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const cnbc = /* @__PURE__ */ defineTable(embeds, embedOptions)
