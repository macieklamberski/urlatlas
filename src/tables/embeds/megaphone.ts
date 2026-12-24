import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { checks } from '../pages/megaphone.js'

// The playlist host plays an episode named in `e` and a show named in `p`, from where it starts.
// The legacy player plays an episode named in `e` or in its path.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://playlist.megaphone.fm/?e={episodeId}{&start}',
    aliases: [
      'https://player.megaphone.fm/?e={episodeId}{&start}',
      'https://player.megaphone.fm/{episodeId}{?start}',
    ],
  },
  { key: 'playlist', main: 'https://playlist.megaphone.fm/?p={showId}{&start}' },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const megaphone = defineEmbedUrls(embeds, embedOptions)
