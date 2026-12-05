import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The player serves on app.hearthis.at and on the site's hosts.
const playerHosts = { exact: ['hearthis.at', 'www.hearthis.at', 'app.hearthis.at'] }

// A segment behind a track's id only colours the player. A set's id is `{set}-{user}` on a carrier
// and the bare set id in the embed dialog, and both play the same set. The player answers the
// route words in any case.
const embeds = urlRows([
  {
    key: 'track',
    main: 'https://app.hearthis.at/embed/{trackId}/',
    aliases: ['{scheme}://{host}/embed/{trackId}/', '{scheme}://{host}/embed/{trackId}/{theme}/'],
  },
  {
    key: 'set',
    main: 'https://app.hearthis.at/set/{setId}/embed/',
    aliases: ['{scheme}://{host}/set/{setId}/embed/'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const hearthis = /* @__PURE__ */ defineTable(embeds, embedOptions)
