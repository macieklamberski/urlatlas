import { sportadmin as feeds } from '../feeds/sportadmin.js'
import { hosts, sportadmin as pages } from '../pages/sportadmin.js'
import { definePlatform } from '../utils/platforms.js'

export const sportadmin = definePlatform({
  hosts,
  feeds,
  pages,
})
