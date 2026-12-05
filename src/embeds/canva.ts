import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The viewer frames a design on `/view?embed` and a video design on `/watch?embed`, and answers a
// login redirect for a share token that does not match the design. The design's page refuses
// framing. Older snippets leave the share token out.
const embeds = pageRows([
  {
    key: 'design',
    main: 'https://www.canva.com/design/{designId}/{token}/view?embed',
    aliases: ['https://www.canva.com/design/{designId}/{token}/view'],
  },
  {
    key: 'design',
    main: 'https://www.canva.com/design/{designId}/view?embed',
    aliases: ['https://www.canva.com/design/{designId}/view'],
  },
  {
    key: 'video',
    main: 'https://www.canva.com/design/{designId}/{token}/watch?embed',
    aliases: ['https://www.canva.com/design/{designId}/{token}/watch'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const canva = /* @__PURE__ */ defineTable(embeds, embedOptions)
