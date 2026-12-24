import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A chart renders its own PNG with the query that selects its tab and entities. An explorer has
// no render.
const thumbnails = urlRows([
  { key: 'chart', main: '{scheme}://ourworldindata.org/grapher/{slug}.png{?query*}' },
])

export const ourworldindata = defineTable(thumbnails)
