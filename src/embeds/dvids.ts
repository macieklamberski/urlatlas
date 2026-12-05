import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The share dialog writes the player `/video/embed/{id}`, which answers 404 for the route in
// capitals. The video page `/video/{id}` answers 301 onto its slugged page, and both name the same
// video. The apex answers 301 onto `www`.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.dvidshub.net/video/embed/{id}',
    aliases: ['https://www.dvidshub.net/video/{id}/{slug}', 'https://www.dvidshub.net/video/{id}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const dvids = /* @__PURE__ */ defineTable(embeds, embedOptions)
