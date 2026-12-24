import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// An unknown ASIN answers 200 with a 1 by 1 GIF, so only a JPEG body is a cover.
const thumbnails = urlRows([
  { key: 'book', main: '{scheme}://m.media-amazon.com/images/P/{asin}.01._SCLZZZZZZZ_.jpg' },
])

export const kindle = defineTable(thumbnails)
