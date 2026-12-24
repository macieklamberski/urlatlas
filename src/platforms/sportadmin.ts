import { sportadmin as feeds } from '../tables/feeds/sportadmin.js'
import { hosts, sportadmin as pages } from '../tables/pages/sportadmin.js'
import { definePlatform } from '../utils/platforms.js'

export const sportadmin = definePlatform({
  hosts,
  feeds,
  pages,
})
