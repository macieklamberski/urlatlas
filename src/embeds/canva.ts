import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The viewer frames a design on `/view?embed` and a video design on `/watch?embed`, and answers a
// login redirect for a share token that does not match the design. The design's page refuses
// framing. Older snippets leave the share token out.
const embeds = embedRows([
  {
    key: 'design',
    main: 'https://www.canva.com/design/{designId}/{token}/view?embed',
    page: 'https://www.canva.com/design/{designId}/{token}/view',
  },
  {
    key: 'design',
    main: 'https://www.canva.com/design/{designId}/view?embed',
    page: 'https://www.canva.com/design/{designId}/view',
  },
  {
    key: 'video',
    main: 'https://www.canva.com/design/{designId}/{token}/watch?embed',
    page: 'https://www.canva.com/design/{designId}/{token}/watch',
  },
  {
    key: 'video',
    main: 'https://www.canva.com/design/{designId}/watch?embed',
    page: 'https://www.canva.com/design/{designId}/watch',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const canva = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
