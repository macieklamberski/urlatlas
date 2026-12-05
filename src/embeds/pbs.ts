import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The retired `video.pbs.org` and the member stations' hosts answer 301 onto `player.pbs.org` on
// the same path, or serve the same player. `video.nhptv.org` no longer resolves, and its ids play
// on `player.pbs.org`.
const playerHosts = {
  exact: [
    'player.pbs.org',
    'video.pbs.org',
    'video.nhptv.org',
    'video.rmpbs.org',
    'video.unctv.org',
    'video.whyy.org',
    'video.wttw.com',
    'watch.weta.org',
  ],
}

// The clip bounds and the chapter, the playback parameters the player reads beside the id.
const playbackQuery = '{?start,end,chapter}'

// `viralplayer` and `widget/partnerplayer` play the same numeric ids, and `partnerplayer` takes a
// base64url slug. The route words answer 404 in capitals, and a path without its trailing slash
// answers 301 onto the slash. The retired Flash player named a video through a portal URL on
// `video.pbs.org`, the numeric id after `videoPlayerInfo` and the slug after `videoinfo`.
const embeds = pageRows([
  {
    key: 'widget',
    main: `https://player.pbs.org/widget/partnerplayer/{id}/${playbackQuery}`,
    aliases: [`{scheme}://{host}/widget/partnerplayer/{id}/${playbackQuery}`],
  },
  {
    key: 'partner',
    main: `https://player.pbs.org/partnerplayer/{slug}/${playbackQuery}`,
    aliases: [
      `{scheme}://{host}/partnerplayer/{slug}/${playbackQuery}`,
      `https://video.pbs.org/videoinfo/{slug}/${playbackQuery}`,
    ],
  },
  {
    key: 'viral',
    main: `https://player.pbs.org/viralplayer/{id}/${playbackQuery}`,
    aliases: [
      `{scheme}://{host}/viralplayer/{id}/${playbackQuery}`,
      `https://video.pbs.org/videoPlayerInfo/{id}${playbackQuery}`,
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const pbs = /* @__PURE__ */ defineTable(embeds, embedOptions)
