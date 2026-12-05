import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The former `mrctv.org` and `www.mrctv.org` answer 301 onto the player with the id kept. The
// route word in another case and a trailing slash answer 301 onto the player too.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://mrcvideo.org/embed/{id}',
    aliases: ['{scheme}://mrctv.org/embed/{id}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const mrcvideo = /* @__PURE__ */ defineTable(embeds, embedOptions)
