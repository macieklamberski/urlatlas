import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// An id that names no commercial answers a generic image.
const thumbnails = urlRows([
  { key: 'spot', main: '{scheme}://images-cdn.ispot.tv/ad/{id}/default-large.jpg' },
])

export const ispot = defineTable(thumbnails)
