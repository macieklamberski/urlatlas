import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The parameters the player reads for where it starts and stops and whether it loops. The start
// position in `#t=` passes through as a fragment.
const videoQuery = '{?start_time,end_time,loop}'

// The player is `/embed/{id}`, and the video page `/watch/{id}` names the same video. The older
// player `/oe/{account}/video/{number}` still plays, under an id Livid assigns that no row can
// compute, so its URL is its own main. The player answers 301 from www and 307 from a trailing
// slash, and serves its route words in capitals.
const embeds = embedRows([
  {
    key: 'video',
    main: `https://livid.com/embed/{id}${videoQuery}`,
    aliases: [`https://livid.com/watch/{id}${videoQuery}`],
    page: 'https://livid.com/watch/{id}',
  },
  { key: 'video', main: `https://livid.com/oe/{account}/video/{number}${videoQuery}` },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const livid = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
