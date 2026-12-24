import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A clip serves its artwork beside its page. A playlist serves none.
const thumbnails = urlRows([
  { key: 'clip', main: '{scheme}://omny.fm/shows/{show}/{clip}/image.jpg' },
])

export const omnystudio = defineTable(thumbnails)
