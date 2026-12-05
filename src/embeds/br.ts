import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// A media token is `av:` and a hex id, in lowercase: the player answers 500 for it in capitals.
// The check ends the decorative slug in front of the token.
const checks = { id: /^av:[0-9a-f]+$/ }

// BR's Mediathek player frames `/mediathek/embed/{token}`, and the embed code writes a slug in
// front of the token, which the player ignores. A segment behind the token, as `/extra`, answers
// 404, while the token plays on the player. The route words answer 404 in capitals.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.br.de/mediathek/embed/{id}',
    aliases: [
      'https://www.br.de/mediathek/embed/{slug}-{id}',
      'https://www.br.de/mediathek/embed/{id}{/tail*}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const br = /* @__PURE__ */ defineTable(embeds, embedOptions)
