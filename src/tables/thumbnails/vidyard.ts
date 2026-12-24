import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

const thumbnails = urlRows([{ key: 'video', main: '{scheme}://play.vidyard.com/{uuid}.jpg' }])

export const vidyard = defineTable(thumbnails)
