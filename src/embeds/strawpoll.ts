import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The snippet frames a poll on `/embed/{id}`, which redirects to the poll's current or archived
// copy. Older snippets write `/embed/polls/{id}`, and the poll page names the same poll. The server
// matches route words in lowercase only, answers the same with a trailing slash and 301 from www.
const embeds = pageRows([
  {
    key: 'poll',
    main: 'https://strawpoll.com/embed/{pollId}',
    aliases: ['https://strawpoll.com/embed/polls/{pollId}', 'https://strawpoll.com/{pollId}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const strawpoll = /* @__PURE__ */ defineTable(embeds, embedOptions)
