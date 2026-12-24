import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// An unknown item answers 302 to the shared `notfound.png`.
const thumbnails = urlRows([{ key: 'item', main: '{scheme}://archive.org/services/img/{id}' }])

export const internetArchive = defineTable(thumbnails)
