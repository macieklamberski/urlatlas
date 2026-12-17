import { bangumi as feeds } from '../feeds/bangumi.js'
import { hosts, bangumi as pages } from '../pages/bangumi.js'
import { definePlatform } from '../utils/platforms.js'

export const bangumi = definePlatform({
  hosts,
  feeds,
  pages,
})
