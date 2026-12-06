import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The snippet frames a poll on `/embed/{id}`, which redirects to the poll's current or archived
// copy. Older snippets write `/embed/polls/{id}`, and the poll page names the same poll. The server
// matches route words in lowercase only, answers the same with a trailing slash and 301 from www.
const embeds = embedRows([
  {
    key: 'poll',
    main: 'https://strawpoll.com/embed/{pollId}',
    aliases: ['https://strawpoll.com/embed/polls/{pollId}'],
    page: 'https://strawpoll.com/{pollId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const strawpoll = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
