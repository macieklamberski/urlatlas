import { podbean as feeds } from '../tables/feeds/podbean.js'
import { hosts, podbean as pages } from '../tables/pages/podbean.js'
import { definePlatform } from '../utils/platforms.js'

export const podbean = definePlatform({
  hosts,
  feeds,
  pages,
})
