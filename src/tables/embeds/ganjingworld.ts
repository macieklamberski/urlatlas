import { isLocaleOrRegion } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { wordRegex } from '../../utils/urls.js'

// ganjing.com and both apexes answer 301 onto www.ganjingworld.com for the same path.
const embedHosts = { exact: ['ganjingworld.com', 'ganjing.com'] }

// A video id is letters and digits, in the case it was issued in. A locale tells itself from the
// route words that share its slot, as `live`.
const checks = { locale: isLocaleOrRegion, id: wordRegex }

// The player and the video page answer 301 from a locale the site serves in front of their route
// to the bare route, and the player 308 from a trailing slash. The video page names the same video.
// The route words are lowercase only.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.ganjingworld.com/embed/{id}',
    aliases: [
      '{scheme}://{host}/embed/{id}',
      '{scheme}://{host}/{locale}/embed/{id}',
      '{scheme}://{host}/video/{id}',
    ],
    page: {
      main: 'https://www.ganjingworld.com/video/{id}',
      aliases: ['{scheme}://{host}/{locale}/video/{id}'],
    },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const ganjingworld = defineEmbedUrls(embeds, embedOptions)
