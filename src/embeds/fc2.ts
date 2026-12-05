import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// FC2 Video's player plays a video by its content id. It answers the route words in any case, and
// a URL without the trailing slash answers 302 to an error page, so the main URL writes the slash.
// The retired Flash player named the same content id in `i`, and old posts still carry it.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://video.fc2.com/embed/player/{videoId}/',
    aliases: [
      '{scheme}://video.fc2.com/embed/player/{videoId}/',
      '{scheme}://video.fc2.com/flv2.swf?i={videoId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { slashRun: true, textCase: true, trailingSlash: true },
}

export const fc2 = /* @__PURE__ */ defineTable(embeds, embedOptions)
