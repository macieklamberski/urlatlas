import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player loads the station by its slug, case included. Without the empty `player-id` it takes
// the path for the id of a web player, so `listen.zeno.fm/player/{id}` alone names no station.
const embeds = embedRows([
  {
    key: 'station',
    main: 'https://listen.zeno.fm/player/{station}?player-id=&station-id={station}',
    aliases: ['https://zeno.fm/player/{station}', 'https://zeno.fm/radio/{station}/'],
    page: { main: 'https://zeno.fm/radio/{station}/' },
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const zeno = defineEmbedUrls(embeds, embedOptions)
