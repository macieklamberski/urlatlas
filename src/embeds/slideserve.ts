import { defineNestedEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'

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
])

// The retired Flash player named the deck's movie in `moviePath`.
const wrappers = urlRows([
  { key: 'flash', main: 'https://www.slideserve.com/player.swf{?moviePath}' },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const slideserve = defineNestedEmbedUrls({
  param: 'moviePath',
  wrappers,
  embeds,
  options: embedOptions,
})
