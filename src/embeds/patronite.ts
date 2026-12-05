import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The widget renders by its numeric id alone, and the slug names the creator page. `small` is the
// only size the route serves, and it answers 404 without both color segments.
const embeds = pageRows([
  {
    key: 'widget',
    main: 'https://patronite.pl/widget/{slug}/{id}/small/light/colorful',
    aliases: ['https://patronite.pl/widget/{slug}/{id}/{size}/{foreground}/{background}'],
  },
])

// A widget keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const patronite = /* @__PURE__ */ defineTable(embeds, embedOptions)
