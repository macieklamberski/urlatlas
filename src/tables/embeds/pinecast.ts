import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player answers 404 for its route word in capitals and 301 from a trailing slash, so the
// main URL writes the route in lowercase with no slash.
const embeds = embedRows([
  { key: 'episode', main: 'https://pinecast.com/player/{episodeId}' },
  // A show's playlist player names the show by its slug. A slug no show holds answers 404.
  { key: 'playlist', main: 'https://pinecast.com/embed/player_playlist/{slug}' },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const pinecast = defineEmbedUrls(embeds, embedOptions)
