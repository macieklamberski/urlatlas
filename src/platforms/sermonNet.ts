import { sermonNet as feeds } from '../feeds/sermonNet.js'
import { hosts, sermonNet as pages } from '../pages/sermonNet.js'
import { definePlatform } from '../utils/platforms.js'

export const sermonNet = definePlatform({
  hosts,
  feeds,
  pages,
})
