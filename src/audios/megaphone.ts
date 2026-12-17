import { checks } from '../platforms/megaphone.js'
import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// An episode's mp3 is on the traffic host under the id its player names.
const audios = urlRows([
  {
    key: 'episode',
    main: '{scheme}://traffic.megaphone.fm/{episodeId}.mp3',
  },
])

const options = {
  checks,
  isQueryKept: false,
}

export const megaphone = defineTable(audios, options)
