import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player names an integration, the publisher's saved player, and the playlist it plays: a
// video's `v-` id, a playlist or a word such as `auto` that lets the integration pick. Without a
// playlist the integration plays its own. `/integration/1/` answers 302 to the player's current
// version, and `iframe-player.html` is the frame the loader builds at a pinned version, which
// answers 404 once that version is gone.
const embeds = pageRows([
  {
    key: 'playlist',
    main: 'https://player.glomex.com/integration/1/integration.html?integrationId={integrationId}&playlistId={playlistId}',
    aliases: [
      'https://player.glomex.com/integration/{version}/integration.html?integrationId={integrationId}&playlistId={playlistId}',
      'https://player.glomex.com/integration/{version}/iframe-player.html?integrationId={integrationId}&playlistId={playlistId}',
    ],
  },
  {
    key: 'integration',
    main: 'https://player.glomex.com/integration/1/integration.html?integrationId={integrationId}',
    aliases: [
      'https://player.glomex.com/integration/{version}/integration.html?integrationId={integrationId}',
      'https://player.glomex.com/integration/{version}/iframe-player.html?integrationId={integrationId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true },
}

export const glomex = /* @__PURE__ */ defineTable(embeds, embedOptions)
