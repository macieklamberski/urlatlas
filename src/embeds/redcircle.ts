import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

// The loader script serves on api.podcache.net under the player's own path.
const embedHosts = { exact: ['redcircle.com', 'api.podcache.net'] }

// A player names its show and episode by uuid: `/ep/latest` renders an empty player.
const checks = { showUuid: uuidRegex, episodeUuid: uuidRegex }

// An episode plays at `/embedded-player/sh/{show}/ep/{episode}` and a show at
// `/embedded-show-webplayer/{show}`: `/embedded-show-player/sh/{show}` answers 404 on
// redcircle.com. An episode's and a show's page name the same episode and show. The show loader
// on api.podcache.net answers 401, and old posts still carry it.
const embeds = urlRows([
  {
    key: 'episode',
    main: 'https://redcircle.com/embedded-player/sh/{showUuid}/ep/{episodeUuid}',
    aliases: [
      '{scheme}://{host}/embedded-player/sh/{showUuid}/ep/{episodeUuid}',
      'https://redcircle.com/shows/{showUuid}/episodes/{episodeUuid}',
    ],
  },
  {
    key: 'show',
    main: 'https://redcircle.com/embedded-show-webplayer/{showUuid}',
    aliases: [
      'https://redcircle.com/shows/{showUuid}',
      'https://api.podcache.net/embedded-show-player/sh/{showUuid}',
    ],
  },
  // A show's player and page also take its name, as `wabi-sabi-lifestyle`, and load the same show.
  {
    key: 'show',
    main: 'https://redcircle.com/embedded-show-webplayer/{show}',
    aliases: ['https://redcircle.com/shows/{show}'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const redcircle = /* @__PURE__ */ defineTable(embeds, embedOptions)
