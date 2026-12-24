import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, hexRegex, uuidRegex } from '../../utils/urls.js'

// An episode is a uuid, the retired embed host's id is a hex run, and the older `/e/` route's id
// is digits.
const checks = { episodeId: uuidRegex, legacyId: hexRegex, legacyNumber: digitsRegex }

// The share host names the same episode as the player. The retired embed host answers 301 to the
// player under a uuid the server assigns, which no row can compute, so its URL is its own main.
// The older `simplecast.com/e/{id}` route is kept the same way: only the server knew its episode.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://player.simplecast.com/{episodeId}',
    aliases: [
      'https://play.simplecast.com/{episodeId}',
      'https://player.bleav.com/?episode={episodeId}', // Bleav's own player over its Simplecast shows
    ],
  },
  { key: 'episode', main: 'https://embed.simplecast.com/{legacyId}' },
  { key: 'episode', main: 'https://simplecast.com/e/{legacyNumber}' },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const simplecast = defineEmbedUrls(embeds, embedOptions)
