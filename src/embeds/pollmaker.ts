import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The snippet frames a poll on `/frame{id}`, with the route word glued to the id. The poll page and
// the results page name the same poll. The server reads the route words in any case, answers the
// same with a trailing slash and 301 from www.
const embeds = pageRows([
  {
    key: 'poll',
    main: 'https://poll-maker.com/frame{pollId}',
    aliases: ['https://poll-maker.com/poll{pollId}', 'https://poll-maker.com/results{pollId}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const pollmaker = /* @__PURE__ */ defineTable(embeds, embedOptions)
