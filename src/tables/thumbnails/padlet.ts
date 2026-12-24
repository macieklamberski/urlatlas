import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// The social preview answers a generic image for an id that names no board.
const thumbnails = urlRows([
  { key: 'board', main: '{scheme}://padlet.net/social-previews/board/{boardId}/opengraph.jpg' },
])

export const padlet = defineTable(thumbnails)
