import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// iframe.mediadelivery.net serves the older player, still answering, and video.bunnycdn.com
// answers 302 from both routes onto it.
const playerHosts = {
  exact: ['player.mediadelivery.net', 'iframe.mediadelivery.net', 'video.bunnycdn.com'],
}

// A video is named by its library and its id. `t` is where it starts, `loop` whether it replays,
// and `token` with `expires` the pair a library with embed authentication needs. The full-window
// `/play` page plays the same video. The player answers 404 from a trailing slash.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://player.mediadelivery.net/embed/{libraryId}/{videoId}{?t,loop,token,expires}',
    aliases: [
      '{scheme}://{host}/embed/{libraryId}/{videoId}{?t,loop,token,expires}',
      '{scheme}://{host}/play/{libraryId}/{videoId}{?t,loop,token,expires}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const bunnystream = /* @__PURE__ */ defineTable(embeds, embedOptions)
