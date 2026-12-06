import { slugRegex } from '../platforms/acast.js'
import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

const checks = { slug: slugRegex }

// player.acast.com answers 302 to embed.acast.com, and the retired player wrote `episodes` in front
// of the episode. The show rows sit above the episode rows, so `$/{slug}` reads as a show.
const embeds = urlRows([
  {
    key: 'show',
    main: 'https://embed.acast.com/{slug}',
    aliases: [
      'https://embed.acast.com/$/{slug}',
      'https://player.acast.com/{slug}',
      'https://player.acast.com/$/{slug}',
    ],
  },
  {
    key: 'episode',
    main: 'https://embed.acast.com/{slug}/{episode}',
    aliases: [
      'https://embed.acast.com/$/{slug}/{episode}',
      'https://player.acast.com/{slug}/episodes/{episode}',
      'https://player.acast.com/{slug}/{episode}',
      'https://player.acast.com/$/{slug}/{episode}',
    ],
  },
])

export const acast = defineTable(embeds, {
  checks,
  lenient: { hostWww: true },
})
