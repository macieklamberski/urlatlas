import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// Speaker Deck serves files on its own host, and no deck id holds a dot.
const checks = { id: dotlessRegex }

// The player opens on `slide`. The legacy `/embed/{id}` frame answers 301 onto the player, and the
// first embed code's script, `/embed/{id}.js`, names the same deck. www answers 302 onto the bare
// host.
const embeds = pageRows([
  {
    key: 'deck',
    main: 'https://speakerdeck.com/player/{id}{?slide}',
    aliases: [
      'https://speakerdeck.com/embed/{id}.js',
      'https://speakerdeck.com/embed/{id}{?slide}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const speakerdeck = /* @__PURE__ */ defineTable(embeds, embedOptions)
