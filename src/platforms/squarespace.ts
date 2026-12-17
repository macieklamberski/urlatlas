import { squarespace as feeds } from '../feeds/squarespace.js'
import { hosts, squarespace as pages } from '../pages/squarespace.js'
import { definePlatform } from '../utils/platforms.js'

export const squarespace = definePlatform({
  hosts,
  feeds,
  pages,
})
