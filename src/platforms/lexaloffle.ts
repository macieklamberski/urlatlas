import { lexaloffle as feeds } from '../tables/feeds/lexaloffle.js'
import { hosts, lexaloffle as pages } from '../tables/pages/lexaloffle.js'
import { definePlatform } from '../utils/platforms.js'

export const lexaloffle = definePlatform({
  hosts,
  feeds,
  pages,
})
