import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The embed dialog writes the audio player as `/player/{id}`. `/listen/{id}` is the older route,
// which answers 302 onto `/player/{id}` with the same id. `web.opendrive.com` and the apex serve
// the files themselves, so the rows write `www.opendrive.com`.
const embeds = embedRows([
  {
    key: 'file',
    main: 'https://www.opendrive.com/player/{id}',
    aliases: ['https://www.opendrive.com/listen/{id}'],
    page: 'https://od.lk/f/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const opendrive = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
