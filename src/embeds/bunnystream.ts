import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// iframe.mediadelivery.net serves the older player, still answering, and video.bunnycdn.com
// answers 302 from both routes onto it.
const embedHosts = {
  exact: ['player.mediadelivery.net', 'iframe.mediadelivery.net', 'video.bunnycdn.com'],
}

// A video is named by its library and its id. `t` is where it starts, `loop` whether it replays,
// and `token` with `expires` the pair a library with embed authentication needs. The full-window
// `/play` page plays the same video. The player answers 404 from a trailing slash.
const embeds = urlRows([
  {
    key: 'video',
    // The player autoplays unless its library turns it off or the URL writes `autoplay=false`.
    main: 'https://player.mediadelivery.net/embed/{libraryId}/{videoId}?autoplay=false{&t,loop,token,expires}',
    aliases: [
      '{scheme}://{host}/embed/{libraryId}/{videoId}?autoplay={autoplay}{&t,loop,token,expires}',
      '{scheme}://{host}/play/{libraryId}/{videoId}?autoplay={autoplay}{&t,loop,token,expires}',
      '{scheme}://{host}/embed/{libraryId}/{videoId}{?t,loop,token,expires}',
      '{scheme}://{host}/play/{libraryId}/{videoId}{?t,loop,token,expires}',
    ],
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const bunnystream = defineTable(embeds, embedOptions)
