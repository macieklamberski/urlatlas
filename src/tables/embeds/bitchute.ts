import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bitchute.js'

// The player answers on www, and the apex answers 301 to it. The video page names the same video,
// and old.bitchute.com serves the old site's page and player for it.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.bitchute.com/embed/{videoId}/',
    aliases: ['{scheme}://{host}/embed/{videoId}/', '{scheme}://{host}/video/{videoId}/'],
    page: { main: 'https://www.bitchute.com/video/{videoId}/' },
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const bitchute = defineEmbedUrls(embeds, embedOptions)
