import { flipboard as feeds } from '../feeds/flipboard.js'
import { hosts, flipboard as pages } from '../pages/flipboard.js'
import { definePlatform } from '../utils/platforms.js'

export const flipboard = definePlatform({
  hosts,
  feeds,
  pages,
})
