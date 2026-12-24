import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player is `/videos/{id}/iframe`, and the route without `/iframe` refuses framing. The older
// snippet's loader script names the same video.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://embed.mediavine.com/videos/{id}/iframe',
    aliases: ['https://video.mediavine.com/videos/{id}.js'],
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
}

export const mediavine = defineEmbedUrls(embeds, embedOptions)
