import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { slugRegex } from '../pages/acast.js'

const checks = { slug: slugRegex }

// The player reads `token` as a private feed's access key and `playlistId` as a playlist.
// `feed=true` lists the show's episodes and plays them in turn, `episode-order=asc` starts a show
// at its first episode, `locked=false` skips subscriber-only ones, and `seek` is the start.
const query = '{?token,playlistId,feed,episode-order,locked,seek}'

// player.acast.com answers 302 to embed.acast.com, and the retired player wrote `episodes` in front
// of the episode. Pippa's player.pippa.io answers 302 onto player.acast.com with the path kept. The
// show rows sit above the episode rows, so `$/{slug}` reads as a show.
const embeds = embedRows([
  {
    key: 'show',
    main: `https://embed.acast.com/{slug}${query}`,
    aliases: [
      `https://embed.acast.com/$/{slug}${query}`,
      `https://player.acast.com/{slug}${query}`,
      `https://player.acast.com/$/{slug}${query}`,
      `https://player.pippa.io/{slug}${query}`,
    ],
  },
  {
    key: 'episode',
    main: `https://embed.acast.com/{slug}/{episode}${query}`,
    aliases: [
      `https://embed.acast.com/$/{slug}/{episode}${query}`,
      `https://player.acast.com/{slug}/episodes/{episode}${query}`,
      `https://player.acast.com/{slug}/{episode}${query}`,
      `https://player.acast.com/$/{slug}/{episode}${query}`,
      `https://player.pippa.io/{slug}/episodes/{episode}${query}`,
    ],
  },
])

export const acast = defineEmbedUrls(embeds, {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true },
})
