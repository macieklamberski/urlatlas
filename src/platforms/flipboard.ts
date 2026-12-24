import { flipboard as feeds } from '../tables/feeds/flipboard.js'
import { hosts, flipboard as pages } from '../tables/pages/flipboard.js'
import { definePlatform } from '../utils/platforms.js'

export const flipboard = definePlatform({
  hosts,
  feeds,
  pages,
})
