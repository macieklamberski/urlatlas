import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The snippet frames a poll on `/embed/{id}`, which redirects to the poll's current or archived
// copy. Older snippets write `/embed/polls/{id}`, and the poll page names the same poll, at
// `/polls/{id}` on older links. The server matches route words in lowercase only, answers the same
// with a trailing slash and 301 from www.
const embeds = embedRows([
  {
    key: 'poll',
    main: 'https://strawpoll.com/embed/{pollId}',
    aliases: ['https://strawpoll.com/embed/polls/{pollId}'],
    page: {
      main: 'https://strawpoll.com/{pollId}',
      aliases: ['https://strawpoll.com/polls/{pollId}'],
    },
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const strawpoll = defineEmbedUrls(embeds, embedOptions)
