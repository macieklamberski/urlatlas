import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player answers 404 for its route word in capitals and from a trailing slash, and 301 from
// `www`. `loop` turns looping off and `t` seeks, in seconds. The oEmbed frame `/o/{id}`, the share
// route, whose token plays the video whatever it holds, and the watch page name the same video.
// An MLB clip plays on `/m/{slug}` under the slug of its page on mlb.com.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://streamable.com/e/{id}{?loop,t}',
    aliases: [
      'https://streamable.com/o/{id}{?loop,t}',
      'https://streamable.com/s/{id}/{token}{?loop,t}',
      'https://streamable.com/{id}{?loop,t}',
    ],
    page: 'https://streamable.com/{id}',
  },
  {
    key: 'clip',
    main: 'https://streamable.com/m/{slug}',
    aliases: ['https://www.mlb.com/video/{slug}', 'https://www.mlb.com/{team}/video/{slug}'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const streamable = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
