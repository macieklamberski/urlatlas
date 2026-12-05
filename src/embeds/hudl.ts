import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player matches its route words in any case and its ids only as written, and serves a
// trailing slash. The apex answers 301 onto `www`. A video is `{kind}/{owner}/{id}` or a bare id,
// and its page, which refuses framing, names the same video. An athlete's reel id does not map
// onto a video, so it keeps its own player.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.hudl.com/embed/video/{kind}/{owner}/{id}',
    aliases: ['https://www.hudl.com/video/{kind}/{owner}/{id}'],
  },
  {
    key: 'video',
    main: 'https://www.hudl.com/embed/video/{id}',
    aliases: ['https://www.hudl.com/video/{id}'],
  },
  { key: 'athlete', main: 'https://www.hudl.com/embed/athlete/{athleteId}/highlights/{reel}' },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const hudl = /* @__PURE__ */ defineTable(embeds, embedOptions)
