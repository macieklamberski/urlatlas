import { podbean as feeds } from '../feeds/podbean.js'
import { hosts, podbean as pages } from '../pages/podbean.js'
import { definePlatform } from '../utils/platforms.js'

export const podbean = definePlatform({
  hosts,
  feeds,
  pages,
})
