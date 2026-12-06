import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The share snippet frames the media library's player with config `bt-od`, policy `69` and the
// account `144277506`, and with `c` alone it answers an empty page. The loader script builds the
// same player from `content`. The share link `dbtg.tv/cvid/{id}` answers 301 onto the video's page
// on `bundestag.de`, which answers 301 from `/mediathek` onto `/mediathek/video`. The route words
// answer 404 in capitals.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://webtv.bundestag.de/pservices/player/embed/nokey?e=bt-od&ep=69&a=144277506&c={id}',
    aliases: [
      'https://webtv.bundestag.de/pservices/player/embed/nokey?c={id}',
      'https://webtv.bundestag.de/player/macros/bttv/hls/player.js?content={id}',
      'https://www.bundestag.de/mediathek/video?videoid={id}',
      'https://www.bundestag.de/mediathek?videoid={id}',
    ],
    page: 'https://dbtg.tv/cvid/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const bundestag = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
