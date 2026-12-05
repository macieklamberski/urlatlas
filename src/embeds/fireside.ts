import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// An episode token is `{show}+{episode}`, the `+` raw: `%2B` in its place answers 404. A player
// version is `v` and a digit.
const checks = { token: /^[^+]+\+[^+]+$/, version: /^v\d$/i }

// A token of any version plays on the current player. `fireside.fm/player/v2/{token}` answers 301
// to the same path on player.fireside.fm. `fireside.fm/s/{token}/iframe` was the share route: it
// answers 301 to share.fireside.fm, which answers 404 for every token, and the token plays on the
// player.
const embeds = urlRows([
  {
    key: 'episode',
    main: 'https://player.fireside.fm/v3/{token}',
    aliases: [
      'https://player.fireside.fm/{version}/{token}',
      'https://fireside.fm/player/{version}/{token}',
      'https://fireside.fm/s/{token}/iframe',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const fireside = /* @__PURE__ */ defineTable(embeds, embedOptions)
