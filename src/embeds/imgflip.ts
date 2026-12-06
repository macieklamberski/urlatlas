import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The embed route is the frame the embed dialog writes. The GIF's page and its file on
// i.imgflip.com name the same GIF. The frame answers 301 from www and from a trailing slash, and
// 404 to its route word in capitals.
const embeds = urlRows([
  {
    key: 'gif',
    main: 'https://imgflip.com/embed/{id}',
    aliases: [
      '{scheme}://imgflip.com/embed/{id}',
      '{scheme}://imgflip.com/gif/{id}',
      '{scheme}://i.imgflip.com/{id}.gif',
    ],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const imgflip = /* @__PURE__ */ defineTable(embeds, embedOptions)
