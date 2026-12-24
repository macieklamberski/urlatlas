import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The bare host answers 301 onto www, and the numbered hosts serve slide images. The player
// ignores segments behind the id. The deck's Flash movie, `/video/{id}.swf`, names the deck too.
const embeds = embedRows([
  {
    key: 'deck',
    main: 'https://www.slideserve.com/embed/{id}',
    aliases: [
      'https://www.slideserve.com/embed/{id}{/tail*}',
      'https://www.slideserve.com/video/{id}.swf',
    ],
  },
  // The retired Flash player's `moviePath` holds the URL of the deck's movie.
  { key: 'deck', main: 'https://www.slideserve.com/player.swf{?moviePath}', unwrap: 'moviePath' },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const slideserve = defineEmbedUrls(embeds, embedOptions)
