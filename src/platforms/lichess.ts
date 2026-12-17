import { lichess as feeds } from '../feeds/lichess.js'
import { hosts, lichess as pages } from '../pages/lichess.js'
import { definePlatform } from '../utils/platforms.js'

export const lichess = definePlatform({
  hosts,
  feeds,
  pages,
})
