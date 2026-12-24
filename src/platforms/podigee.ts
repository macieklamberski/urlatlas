import { podigee as feeds } from '../tables/feeds/podigee.js'
import { hosts, podigee as pages } from '../tables/pages/podigee.js'
import { definePlatform } from '../utils/platforms.js'

export const podigee = definePlatform({
  hosts,
  feeds,
  pages,
})
