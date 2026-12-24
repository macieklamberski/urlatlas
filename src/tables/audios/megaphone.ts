import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { checks } from '../pages/megaphone.js'

// An episode's mp3 is on the traffic host under the id its player names. The dcs host answers 302
// onto it under the same id.
const audios = urlRows([
  {
    key: 'episode',
    main: '{scheme}://traffic.megaphone.fm/{episodeId}.mp3',
    aliases: ['{scheme}://dcs.megaphone.fm/{episodeId}.mp3'],
  },
])

const options = {
  checks,
  isQueryKept: false,
}

export const megaphone = defineTable(audios, options)
