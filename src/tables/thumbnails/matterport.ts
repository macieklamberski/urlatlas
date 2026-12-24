import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([
  { key: 'model', main: '{scheme}://my.matterport.com/api/v2/player/models/{id}/thumb/' },
])

export const matterport = defineTable(thumbnails)
