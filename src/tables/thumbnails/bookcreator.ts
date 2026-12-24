import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([
  {
    key: 'book',
    main: '{scheme}://assets.api.bookcreator.com/{userId}/books/{bookId}/cover/share',
  },
])

export const bookcreator = defineTable(thumbnails)
