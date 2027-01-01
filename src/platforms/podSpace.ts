import { podSpace as feeds } from '../tables/feeds/podSpace.js'
import { hosts, podSpace as pages } from '../tables/pages/podSpace.js'
import { definePlatform } from '../utils/platforms.js'

export const podSpace = definePlatform({
  hosts,
  feeds,
  pages,
})
