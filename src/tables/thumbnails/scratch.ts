import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([
  { key: 'project', main: '{scheme}://cdn2.scratch.mit.edu/get_image/project/{id}_480x360.png' },
])

export const scratch = defineTable(thumbnails)
