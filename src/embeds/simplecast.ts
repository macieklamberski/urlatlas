import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { hexRegex, uuidRegex } from '../utils/urls.js'

// An episode is a uuid, and the retired embed host's id is a hex run.
const checks = { episodeId: uuidRegex, legacyId: hexRegex }

// The share host names the same episode as the player. The retired embed host answers 301 to the
// player under a uuid the server assigns, which no row can compute, so its URL is its own main.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://player.simplecast.com/{episodeId}',
    aliases: ['https://play.simplecast.com/{episodeId}'],
  },
  { key: 'episode', main: 'https://embed.simplecast.com/{legacyId}' },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const simplecast = /* @__PURE__ */ defineTable(embeds, embedOptions)
