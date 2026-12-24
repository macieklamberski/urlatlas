import { sermonNet as feeds } from '../tables/feeds/sermonNet.js'
import { hosts, sermonNet as pages } from '../tables/pages/sermonNet.js'
import { definePlatform } from '../utils/platforms.js'

export const sermonNet = definePlatform({
  hosts,
  feeds,
  pages,
})
