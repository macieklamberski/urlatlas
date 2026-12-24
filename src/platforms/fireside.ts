import { fireside as feeds } from '../tables/feeds/fireside.js'
import { hosts, fireside as pages } from '../tables/pages/fireside.js'
import { definePlatform } from '../utils/platforms.js'

export const fireside = definePlatform({
  hosts,
  feeds,
  pages,
})
