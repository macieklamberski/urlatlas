import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The standalone player names a clip, `c{n}`, or a program, `{program}-{n}`, as the first pair of
// its query, a pair with no name, and the slug behind the id changes nothing. `start` is where it
// starts. The video page `/video/?{id}` names the same video.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.c-span.org/video/standalone/?{id}{&start}',
    aliases: [
      'https://www.c-span.org/video/standalone/?{id}/{slug}{&start}',
      'https://www.c-span.org/video/?{id}/{slug}{&start}',
      'https://www.c-span.org/video/?{id}{&start}',
    ],
    page: 'https://www.c-span.org/video/?{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true },
}

export const cspan = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
