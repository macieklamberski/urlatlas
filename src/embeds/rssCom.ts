import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The player plays an episode by its numeric id under the show's slug, the show's newest episode
// under `latest`, in lowercase only, and the show with its episode list under the slug alone. `v=2`
// asks for the layout the embed dialog writes, and `time` is where playback starts.
const embeds = urlRows([
  {
    key: 'latest',
    main: 'https://player.rss.com/{show}/latest?v=2{&time}',
    aliases: ['https://player.rss.com/{show}/latest{?time}'],
  },
  {
    key: 'episode',
    main: 'https://player.rss.com/{show}/{episodeId}?v=2{&time}',
    aliases: ['https://player.rss.com/{show}/{episodeId}{?time}'],
  },
  {
    key: 'podcast',
    main: 'https://player.rss.com/{show}?v=2{&time}',
    aliases: ['https://player.rss.com/{show}{?time}'],
  },
])

const embedOptions = {
  checks: { episodeId: digitsRegex },
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const rssCom = /* @__PURE__ */ defineTable(embeds, embedOptions)
