import { podpoint as feeds } from '../tables/feeds/podpoint.js'
import { hosts, podpoint as pages } from '../tables/pages/podpoint.js'
import { definePlatform } from '../utils/platforms.js'

export const podpoint = definePlatform({
  hosts,
  feeds,
  pages,
})
