import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The frame and the scripts serve on both hosts.
const hosts = { exact: ['player.cnevids.com', 'player-backend.cnevids.com'] }

// The share dialog writes a script, `/script/video/{id}.js`, that names no frame. The older
// script names a player before the video, and the oldest frame the video before the player. The
// frame answers 200 for any id, and `embed-api.json?videoId={id}` 404 for one that names no
// video. The route words answer only in lowercase.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://player.cnevids.com/iframe/video/{id}',
    aliases: [
      '{scheme}://{host}/iframe/video/{id}',
      '{scheme}://{host}/script/video/{id}.js',
      '{scheme}://{host}/embedjs/{player}/video/{id}.js',
      '{scheme}://{host}/embed/{id}/{player}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const condenast = /* @__PURE__ */ defineTable(embeds, embedOptions)
