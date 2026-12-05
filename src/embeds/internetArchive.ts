import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { wordDotOrHyphenRegex } from '../utils/urls.js'

// An identifier is letters, digits, underscores, dots and hyphens, so a player query glued onto it
// with `&`, as `some_album&playlist=1`, names no item.
const checks = { id: wordDotOrHyphenRegex }

// The player keeps the parameters that say what plays: `playlist` lists the item's files,
// `list_height` sizes that list, and `start` and `end` name a span of a recording.
const playerQuery = '{?playlist,list_height,start,end}'

// `/embed/{id}` plays an item's first file, and a file path behind the id plays that file. An
// item's page frames the same player. `/stream/{id}`, the retired book reader, answers 301 to the
// item's page, and the book file it names is no file the player takes.
const embeds = pageRows([
  {
    key: 'item',
    main: `https://archive.org/embed/{id}{/file*}${playerQuery}`,
    aliases: [`https://archive.org/details/{id}{/file*}${playerQuery}`],
  },
  {
    key: 'item',
    main: `https://archive.org/embed/{id}${playerQuery}`,
    aliases: [
      `https://archive.org/details/{id}${playerQuery}`,
      `https://archive.org/stream/{id}${playerQuery}`,
      `https://archive.org/stream/{id}{/file*}${playerQuery}`,
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, slashRun: true, textCase: true, trailingSlash: true },
}

export const internetArchive = /* @__PURE__ */ defineTable(embeds, embedOptions)
