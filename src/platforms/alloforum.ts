import { alloforum as feeds } from '../feeds/alloforum.js'
import { hosts, alloforum as pages } from '../pages/alloforum.js'
import { definePlatform } from '../utils/platforms.js'

export const alloforum = definePlatform({
  hosts,
  feeds,
  pages,
})
