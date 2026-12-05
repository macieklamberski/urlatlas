import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// `static01.nyt.com` answers 301 onto `www.nytimes.com` on the same path, and
// `graphics8.nytimes.com` carried the player in older posts.
const playerHosts = {
  exact: ['www.nytimes.com', 'graphics8.nytimes.com', 'static01.nyt.com'],
}

// The Brightcove-era `bcvideo` player names the video the way the current player does, and the
// current player plays its ids.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.nytimes.com/video/players/offsite/index.html?videoId={id}',
    aliases: [
      '{scheme}://{host}/video/players/offsite/index.html?videoId={id}',
      '{scheme}://{host}/bcvideo/1.0/iframe/embed.html?videoId={id}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
}

export const nytimes = /* @__PURE__ */ defineTable(embeds, embedOptions)
