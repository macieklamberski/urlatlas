import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { episodeId: digitsRegex }

// The API plays an episode's mp3 by its id. The download route a feed's enclosure writes adds the
// file name, which serves the same file whatever it says.
const audios = urlRows([
  {
    key: 'episode',
    main: '{scheme}://api.spreaker.com/v2/episodes/{episodeId}/play.mp3',
    aliases: ['{scheme}://api.spreaker.com/download/episode/{episodeId}/{fileName}'],
  },
])

const options = {
  checks,
  isQueryKept: false,
}

export const spreaker = defineTable(audios, options)
