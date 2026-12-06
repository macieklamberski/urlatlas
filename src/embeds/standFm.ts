import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// An episode or channel id is hex, which keeps a route word such as `/episodes/new`, a live page,
// out of the id.
const checks = { episodeId: hexRegex, channelId: hexRegex }

// The player is the item's page under `/embed`, and the page names the same item. Both match
// their route words in any case.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://stand.fm/embed/episodes/{episodeId}',
    page: 'https://stand.fm/episodes/{episodeId}',
  },
  {
    key: 'channel',
    main: 'https://stand.fm/embed/channels/{channelId}',
    page: 'https://stand.fm/channels/{channelId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const standFm = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
