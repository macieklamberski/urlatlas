import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// The chart frame's PNG, drawn from the frame's own query. A series that does not exist draws
// an empty chart.
const images = urlRows([
  {
    key: 'chart',
    main: 'https://tradingeconomics.com/charts/embed.png?s={symbol}{&d1,d2,type,forecast,url2,h,w}',
  },
])

export const tradingeconomics = defineTable(images, { isQueryKept: false })
