import { defineTable } from 'urlmason'
import { hosts } from '../platforms/omnystudio.js'
import { pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// A clip's artwork sits beside its page as `image.jpg`, and no slug holds a dot.
const checks = { clip: dotlessRegex, playlist: dotlessRegex }

// The player matches its route words in lowercase only and answers 308 from a trailing slash and
// 301 from www. `media` picks the video rendering and `t` a start position. A clip's and a
// playlist's page name the same item, and refuse framing.
const embeds = pageRows([
  {
    key: 'playlist',
    main: 'https://omny.fm/shows/{show}/playlists/{playlist}/embed{?media,t}',
    aliases: [
      '{scheme}://{host}/shows/{show}/playlists/{playlist}/embed{?media,t}',
      '{scheme}://{host}/shows/{show}/playlists/{playlist}',
    ],
  },
  {
    key: 'clip',
    main: 'https://omny.fm/shows/{show}/{clip}/embed{?media,t}',
    aliases: [
      '{scheme}://{host}/shows/{show}/{clip}/embed{?media,t}',
      '{scheme}://{host}/shows/{show}/{clip}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const omnystudio = /* @__PURE__ */ defineTable(embeds, embedOptions)
