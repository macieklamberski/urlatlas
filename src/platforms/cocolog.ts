import { cocolog as feeds } from '../tables/feeds/cocolog.js'
import { hosts, cocolog as pages } from '../tables/pages/cocolog.js'
import { definePlatform } from '../utils/platforms.js'

export const cocolog = definePlatform({
  hosts,
  feeds,
  pages,
})
