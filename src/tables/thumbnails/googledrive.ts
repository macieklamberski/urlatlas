import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([
  { key: 'file', main: '{scheme}://drive.google.com/thumbnail?id={id}&sz=w640' },
])

export const googledrive = defineTable(thumbnails)
