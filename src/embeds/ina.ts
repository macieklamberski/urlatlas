import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player plays an item named by its id alone. The old player route answers 301 onto it with
// a player id and key, under which it plays nothing. The retired Flash ticket and script loader
// routes answer 404, while their ids play. A route word in another case answers 404. The old
// player routes carry segments behind the size, as `/0/148db8`, that name no other item, and
// answer the same without the size.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://player.ina.fr/embed/{id}',
    aliases: [
      '{scheme}://player.ina.fr/player/embed/{id}/{playerId}/{playerKey}/{width}/{height}',
      '{scheme}://player.ina.fr/player/embed/{id}/{playerId}/{playerKey}/{width}/{height}{/tail*}',
      '{scheme}://player.ina.fr/player/embed/{id}/{playerId}/{playerKey}',
      '{scheme}://www.ina.fr/video/embed/{id}/{playerId}/{playerKey}/{width}/{height}',
      '{scheme}://www.ina.fr/video/embed/{id}/{playerId}/{playerKey}/{width}/{height}{/tail*}',
      '{scheme}://www.ina.fr/video/embed/{id}/{playerId}/{playerKey}',
      '{scheme}://www.ina.fr/video/ticket/{id}/{playerId}/{playerKey}',
      '{scheme}://www.ina.fr/player/embed/w/{width}/h/{height}/id_notice/{id}/id_utilisateur/{user}/hash/{hash}',
      '{scheme}://www.ina.fr/video/{id}',
    ],
    page: { main: 'https://www.ina.fr/video/{id}' },
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const ina = defineEmbedUrls(embeds, embedOptions)
