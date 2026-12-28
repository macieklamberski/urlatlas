import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player's path is the video, the partner and the player, and the partner number 1 plays the
// video of any partner. With no partner between them, Brid takes the player's number for one and
// opens an error. The player answers 404 to its route words in capitals.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://services.brid.tv/services/iframe/video/{id}/1/{player}',
    aliases: [
      '{scheme}://services.brid.tv/services/iframe/video/{id}/{partner}/{player}{/tail*}',
      '{scheme}://services.brid.tv/services/iframe/video/{id}/{player}',
    ],
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const brid = defineEmbedUrls(embeds, embedOptions)
