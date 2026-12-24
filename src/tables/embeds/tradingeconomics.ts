import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The CloudFront host serves the same chart frame as tradingeconomics.com, and the retired CDN host
// answers 301 onto it with the query kept.
const embedHosts = {
  exact: ['tradingeconomics.com', 'cdn.tradingeconomics.com', 'd3fy651gv2fhd3.cloudfront.net'],
}

// The chart frame holds one PNG of the series `s`, drawn from `d1` to `d2` as `type` with
// `forecast` points, at `w` by `h`, beside the series of the page `url2` names, whose legend
// `title=false` hides. `ref` is the path of the indicator's page, which the frame links. The frame
// answers 301 from www and from a missing slash.
const embeds = embedRows([
  {
    key: 'chart',
    main: 'https://tradingeconomics.com/embed/?s={symbol}{&d1,d2,type,forecast,url2,title,h,w,ref}',
    aliases: ['{scheme}://{host}/embed/?s={symbol}{&d1,d2,type,forecast,url2,title,h,w,ref}'],
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const tradingeconomics = defineEmbedUrls(embeds, embedOptions)
