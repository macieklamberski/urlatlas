import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player reads the segments after `player` as options, each split on `;`. `guid:{item}` loads
// that item and `playlist:{playlist}` a playlist, in place of the show's or episode's. The rest,
// as `fixed-size` or `list:opened`, change only the display, so a check keeps the two that pick
// what plays out of the display options.
const checks = { options: /^(?!(?:.*[/;])?(?:guid|playlist):).*$/i }

// The player of a show answers 302 to the player of its latest episode. A show's and an episode's
// page name the same show and episode. An item and a playlist play the same under the show's
// player as under an episode's, and the show's is the shorter spelling.
const embeds = embedRows([
  {
    key: 'playlist',
    main: 'https://podcloud.fr/podcast/{show}/player/playlist:{playlist}',
    aliases: ['https://podcloud.fr/podcast/{show}/episode/{episode}/player/playlist:{playlist}'],
  },
  {
    key: 'episode',
    main: 'https://podcloud.fr/podcast/{show}/player/guid:{guid}',
    aliases: [
      'https://podcloud.fr/podcast/{show}/player/{option};guid:{guid}',
      'https://podcloud.fr/podcast/{show}/episode/{episode}/player/guid:{guid}',
      'https://podcloud.fr/podcast/{show}/episode/{episode}/player/{option};guid:{guid}',
    ],
  },
  {
    key: 'episode',
    main: 'https://podcloud.fr/podcast/{show}/episode/{episode}/player',
    aliases: ['https://podcloud.fr/podcast/{show}/episode/{episode}/player{/options*}'],
    page: 'https://podcloud.fr/podcast/{show}/episode/{episode}',
  },
  {
    key: 'podcast',
    main: 'https://podcloud.fr/podcast/{show}/player',
    aliases: ['https://podcloud.fr/podcast/{show}/player{/options*}'],
    page: 'https://podcloud.fr/podcast/{show}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podcloud = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
