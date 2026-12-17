import { dasauge as feeds } from '../feeds/dasauge.js'
import { hosts, dasauge as pages } from '../pages/dasauge.js'
import { definePlatform } from '../utils/platforms.js'

export const dasauge = definePlatform({
  hosts,
  feeds,
  pages,
})
