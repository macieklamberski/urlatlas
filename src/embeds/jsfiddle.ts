import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// A fiddle is `{author}/{slug}/{version}`, the author and the version each optional, so two
// segments are `{author}/{slug}` or `{slug}/{version}`. The loader script at `/embed/` frames
// `/embedded/`, and both take the panels and the theme behind the fiddle.
const embeds = urlRows([
  {
    key: 'fiddle',
    main: 'https://jsfiddle.net{/fiddle*}/embedded/',
    aliases: [
      'https://jsfiddle.net{/fiddle*}/embedded/{panels}/{theme}/',
      'https://jsfiddle.net{/fiddle*}/embedded/{panels}/',
      'https://jsfiddle.net{/fiddle*}/embed/{panels}/{theme}/',
      'https://jsfiddle.net{/fiddle*}/embed/{panels}/',
      'https://jsfiddle.net{/fiddle*}/embed/',
    ],
  },
])

// A fiddle keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const jsfiddle = /* @__PURE__ */ defineTable(embeds, embedOptions)
