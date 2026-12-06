import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// The video player serves on www, on the apex, which answers 301 to www, and on the draft host.
const embedHosts = { exact: ['blogger.com', 'www.blogger.com', 'draft.blogger.com'] }

// A video uploaded to Blogger plays under its token. The player answers 200 for any token, and
// only a live one carries the video's streams.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://www.blogger.com/video.g?token={token}',
    aliases: ['{scheme}://{host}/video.g?token={token}'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
}

export const blogger = /* @__PURE__ */ defineTable(embeds, embedOptions)
