import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { wordRegex } from '../../utils/urls.js'

const checks = { id: wordRegex }

// An animated image is an mp4 on i.imgur.com, and its gifv page plays that mp4.
const videos = urlRows([
  {
    key: 'image',
    main: '{scheme}://i.imgur.com/{id}.mp4',
    aliases: ['{scheme}://i.imgur.com/{id}.gifv'],
  },
])

const options = {
  checks,
  isQueryKept: false,
}

export const imgur = defineTable(videos, options)
