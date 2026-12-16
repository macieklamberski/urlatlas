import { podigee as feeds } from '../feeds/podigee.js'
import { hosts, podigee as pages } from '../pages/podigee.js'
import { definePlatform } from '../utils/platforms.js'

export const podigee = definePlatform({
  hosts,
  feeds,
  pages,
})
