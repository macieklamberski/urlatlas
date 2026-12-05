import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player answers 301 onto its trailing slash, and `/watch/` on its host 301 onto the player.
// The video's page on `www.tmz.com` names the same video. The route words answer 404 in capitals.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://share.tmz.com/videos/{slug}/',
    aliases: ['https://share.tmz.com/watch/{slug}/', 'https://www.tmz.com/watch/{slug}/'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const tmz = /* @__PURE__ */ defineTable(embeds, embedOptions)
