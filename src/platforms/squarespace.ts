import { squarespace as feeds } from '../tables/feeds/squarespace.js'
import { hosts, squarespace as pages } from '../tables/pages/squarespace.js'
import { definePlatform } from '../utils/platforms.js'

export const squarespace = definePlatform({
  hosts,
  feeds,
  pages,
})
