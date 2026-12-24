import { isProgrammer as feeds } from '../tables/feeds/isProgrammer.js'
import { hosts, isProgrammer as pages } from '../tables/pages/isProgrammer.js'
import { definePlatform } from '../utils/platforms.js'

export const isProgrammer = definePlatform({
  hosts,
  feeds,
  pages,
})
