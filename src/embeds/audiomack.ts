import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// `key` unlocks a private item and is the only parameter the player reads. The player answers 308
// from the kind in front of the artist and from a trailing slash, and www answers 301 onto the
// apex. The embed2, embed3 and embed4 routes are retired players that answer 404, and an item's
// page names the same item.
const embeds = pageRows([
  {
    key: 'song',
    main: 'https://audiomack.com/embed/{artist}/song/{slug}{?key}',
    aliases: [
      'https://audiomack.com/embed/song/{artist}/{slug}{?key}',
      'https://audiomack.com/embed2/{artist}/{slug}',
      'https://audiomack.com/embed3/{artist}/{slug}',
      'https://audiomack.com/embed4/{artist}/{slug}',
      'https://audiomack.com/embed4-large/{artist}/{slug}',
      'https://audiomack.com/{artist}/song/{slug}{?key}',
    ],
  },
  {
    key: 'album',
    main: 'https://audiomack.com/embed/{artist}/album/{slug}{?key}',
    aliases: [
      'https://audiomack.com/embed/album/{artist}/{slug}{?key}',
      'https://audiomack.com/embed3-album/{artist}/{slug}',
      'https://audiomack.com/embed4-album/{artist}/{slug}',
      'https://audiomack.com/{artist}/album/{slug}{?key}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://audiomack.com/embed/{artist}/playlist/{slug}{?key}',
    aliases: [
      'https://audiomack.com/embed/playlist/{artist}/{slug}{?key}',
      'https://audiomack.com/{artist}/playlist/{slug}{?key}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const audiomack = /* @__PURE__ */ defineTable(embeds, embedOptions)
