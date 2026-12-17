import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// A playlist has no thumbnail: `/thumbnail/playlist/{id}` answers 404.
const thumbnails = urlRows([
  { key: 'video', main: '{scheme}://www.dailymotion.com/thumbnail/video/{id}' },
])

export const dailymotion = defineTable(thumbnails)
