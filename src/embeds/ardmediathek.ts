import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player is `www.ardmediathek.de/embed/{id}`, and `startTime` sets where it starts. The
// video's page names the same video, by its id alone or behind the show, the title and the
// channel. The retired routes under a channel, `/{channel}/embed/{id}`, which answers 404, and
// `/{channel}/player/{id}`, which answers 410, name ids that play on the player.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.ardmediathek.de/embed/{id}{?startTime}',
    aliases: [
      'https://www.ardmediathek.de/{channel}/embed/{id}{?startTime}',
      'https://www.ardmediathek.de/{channel}/player/{id}/{slug}',
      'https://www.ardmediathek.de/{channel}/player/{id}',
      'https://www.ardmediathek.de/video/{show}/{title}/{channel}/{id}',
    ],
    page: 'https://www.ardmediathek.de/video/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const ardmediathek = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
