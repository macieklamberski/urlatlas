import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// Tableau writes a view's snapshot under the first two letters of its workbook, though any two
// serve the same picture. Many real views have no snapshot and answer 200 with a blank 70-byte
// png, so a 70-byte answer means there is no picture.
const thumbnails = urlRows([
  {
    key: 'view',
    main: '{scheme}://public.tableau.com/static/images/{prefix}/{workbook}/{sheet}/1.png',
  },
])

export const tableau = defineTable(thumbnails)
