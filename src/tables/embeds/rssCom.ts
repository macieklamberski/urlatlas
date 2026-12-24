import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// The player plays an episode by its numeric id under the show's slug, the show's newest episode
// under `latest`, in lowercase only, and the show with its episode list under the slug alone. `v=2`
// asks for the layout the embed dialog writes, and `time` is where playback starts. The newest
// episode links the show's page, and the show's row comes first so that page reads as the show.
// The player plays any other word behind the slug, as `/episodes`, as the show.
const embeds = embedRows([
  {
    key: 'podcast',
    main: 'https://player.rss.com/{show}?v=2{&time}',
    aliases: ['https://player.rss.com/{show}{?time}'],
    page: { main: 'https://rss.com/podcasts/{show}/' },
  },
  {
    key: 'latest',
    main: 'https://player.rss.com/{show}/latest?v=2{&time}',
    aliases: ['https://player.rss.com/{show}/latest{?time}'],
    page: { main: 'https://rss.com/podcasts/{show}/' },
  },
  {
    key: 'episode',
    main: 'https://player.rss.com/{show}/{episodeId}?v=2{&time}',
    aliases: ['https://player.rss.com/{show}/{episodeId}{?time}'],
    page: { main: 'https://rss.com/podcasts/{show}/{episodeId}/' },
  },
  {
    key: 'podcast',
    main: 'https://player.rss.com/{show}?v=2{&time}',
    aliases: [
      'https://player.rss.com/{show}/{word}?v=2{&time}',
      'https://player.rss.com/{show}/{word}{?time}',
    ],
    page: { main: 'https://rss.com/podcasts/{show}/' },
  },
])

const embedOptions = {
  checks: { episodeId: digitsRegex },
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const rssCom = defineEmbedUrls(embeds, embedOptions)
