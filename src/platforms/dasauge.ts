import { dasauge as feeds } from '../tables/feeds/dasauge.js'
import { hosts, dasauge as pages } from '../tables/pages/dasauge.js'
import { definePlatform } from '../utils/platforms.js'

export const dasauge = definePlatform({
  hosts,
  feeds,
  pages,
})
