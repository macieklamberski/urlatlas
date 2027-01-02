import { savane as feeds } from '../tables/feeds/savane.js'
import { hosts, savane as pages } from '../tables/pages/savane.js'
import { definePlatform } from '../utils/platforms.js'

export const savane = definePlatform({
  hosts,
  feeds,
  pages,
})
