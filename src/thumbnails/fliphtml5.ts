import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

const thumbnails = urlRows([
  { key: 'book', main: 'https://online.fliphtml5.com/{account}/{book}/files/shot.jpg' },
])

export const fliphtml5 = defineTable(thumbnails)
