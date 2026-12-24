import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// The render is of the chart's latest published version.
const thumbnails = urlRows([
  { key: 'chart', main: '{scheme}://datawrapper.dwcdn.net/{id}/full.png' },
])

export const datawrapper = defineTable(thumbnails)
