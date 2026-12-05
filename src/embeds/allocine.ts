import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The trailer player is `player.allocine.fr/{cmedia}.html`, the embed the video page names. The
// blog player, `iblogvision.aspx?cmedia={cmedia}`, and the retired Flash player,
// `/blogvision/{cmedia}`, which answers 410, take the same id. The video page names the trailer by
// `cmedia` beside the film's id, and plays the trailer whatever film id it carries. The server
// answers the route words in lowercase only.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://player.allocine.fr/{cmedia}.html',
    aliases: [
      'https://www.allocine.fr/_video/iblogvision.aspx?cmedia={cmedia}',
      'https://www.allocine.fr/blogvision/{cmedia}',
      'https://www.allocine.fr/video/player_gen_cmedia={cmedia}&cfilm={film}.html',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const allocine = /* @__PURE__ */ defineTable(embeds, embedOptions)
