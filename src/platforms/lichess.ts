import { lichess as feeds } from '../tables/feeds/lichess.js'
import { hosts, lichess as pages } from '../tables/pages/lichess.js'
import { definePlatform } from '../utils/platforms.js'

export const lichess = definePlatform({
  hosts,
  feeds,
  pages,
})
