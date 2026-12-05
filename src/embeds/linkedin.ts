import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The frame names a post by its urn, a share, activity or ugcPost urn alike, escaped colons
// included, and the post page names it the same way. The frame shows the same post on the apex
// host and with a trailing slash. The route words answer 404 in capitals.
const embeds = urlRows([
  {
    key: 'post',
    main: 'https://www.linkedin.com/embed/feed/update/{urn}',
    aliases: ['{scheme}://www.linkedin.com/feed/update/{urn}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const linkedin = /* @__PURE__ */ defineTable(embeds, embedOptions)
