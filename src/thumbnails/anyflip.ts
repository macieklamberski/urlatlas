import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

const thumbnails = urlRows([
  { key: 'book', main: 'https://online.anyflip.com/{user}/{book}/files/shot.jpg' },
])

export const anyflip = defineTable(thumbnails)
