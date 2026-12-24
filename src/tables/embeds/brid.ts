import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The iframe player plays a video under a player of the partner's, and a retired player falls back
// to the partner's current one. It answers the same page over http and from a trailing slash, and
// 404 to its route words in capitals.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://services.brid.tv/services/iframe/video/{id}/{player}',
    aliases: ['{scheme}://services.brid.tv/services/iframe/video/{id}/{player}'],
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const brid = defineEmbedUrls(embeds, embedOptions)
