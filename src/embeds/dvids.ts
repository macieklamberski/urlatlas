import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The share dialog writes the player `/video/embed/{id}`, which answers 404 for the route in
// capitals. The video page `/video/{id}` answers 301 onto its slugged page, and both name the same
// video. The apex answers 301 onto `www`.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.dvidshub.net/video/embed/{id}',
    aliases: ['https://www.dvidshub.net/video/{id}/{slug}'],
    page: 'https://www.dvidshub.net/video/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const dvids = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
