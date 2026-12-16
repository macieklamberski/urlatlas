import { medium as feeds } from '../feeds/medium.js'
import { hosts, medium as pages } from '../pages/medium.js'
import { definePlatform } from '../utils/platforms.js'

export const medium = definePlatform({
  hosts,
  feeds,
  pages,
})
