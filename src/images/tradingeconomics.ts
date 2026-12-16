import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'

// The chart frame loads its PNG from the CloudFront host, and the indicator pages link it under the
// indicator's slug, on the language hosts too. Every route serves the same chart for the same
// query, whatever the slug.
const hosts = {
  exact: [
    'tradingeconomics.com',
    'cdn.tradingeconomics.com',
    'it.tradingeconomics.com',
    'd3fy651gv2fhd3.cloudfront.net',
  ],
}

// The chart frame's PNG, drawn from the frame's own query. A series that does not exist draws
// an empty chart.
const images = urlRows([
  {
    key: 'chart',
    main: '{scheme}://tradingeconomics.com/charts/embed.png?s={symbol}{&d1,d2,type,forecast,url2,title,h,w}',
    aliases: [
      '{scheme}://{host}/charts/embed.png?s={symbol}{&d1,d2,type,forecast,url2,title,h,w}',
      '{scheme}://{host}/charts/{slug}.png?s={symbol}{&d1,d2,type,forecast,url2,title,h,w}',
    ],
  },
])

const options = {
  hosts,
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const tradingeconomics = defineTable(images, options)
