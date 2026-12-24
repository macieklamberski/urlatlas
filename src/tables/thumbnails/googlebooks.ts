import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// An id that names no volume answers a 1 KB png placeholder.
const thumbnails = urlRows([
  {
    key: 'volume',
    main: '{scheme}://books.google.com/books/content?id={id}&printsec=frontcover&img=1&zoom=1',
  },
])

export const googlebooks = defineTable(thumbnails)
