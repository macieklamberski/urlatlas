import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// Tableau writes a view's snapshot under the first two letters of its workbook, though any two
// serve the same picture. A view with no snapshot answers 200 with a blank 70-byte png.
const thumbnails = urlRows([
  {
    key: 'view',
    main: 'https://public.tableau.com/static/images/{prefix}/{workbook}/{sheet}/1.png',
  },
])

export const tableau = defineTable(thumbnails)
