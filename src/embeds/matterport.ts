import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// Matterport's oEmbed writes the showcase `/show/?m={id}`. The start pose a shared location link
// writes places the camera, and `lang` sets the showcase's language. `/SHOW/` answers the
// account app, which refuses framing, so the route keeps its case.
const embeds = pageRows([
  {
    key: 'model',
    main: 'https://my.matterport.com/show/?m={id}{&start,sm,sp,sq,sr,ss,sf,sz,lang}',
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const matterport = /* @__PURE__ */ defineTable(embeds, embedOptions)
