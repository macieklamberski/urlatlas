import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The video player serves on www, on the apex, which answers 301 to www, and on the draft host.
const playerHosts = { exact: ['blogger.com', 'www.blogger.com', 'draft.blogger.com'] }

// A video uploaded to Blogger plays under its token. The player answers 200 for any token, and
// only a live one carries the video's streams.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://www.blogger.com/video.g?token={token}',
    aliases: ['{scheme}://{host}/video.g?token={token}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  isQueryKept: false,
}

export const blogger = /* @__PURE__ */ defineTable(embeds, embedOptions)
