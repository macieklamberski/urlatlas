import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([{ key: 'recording', main: '{scheme}://asciinema.org/a/{id}.svg' }])

export const asciinema = defineTable(thumbnails)
