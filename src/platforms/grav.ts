import { grav as feeds } from '../tables/feeds/grav.js'
import { grav as pages } from '../tables/pages/grav.js'
import { definePlatform } from '../utils/platforms.js'

export const grav = definePlatform({
  feeds,
  pages,
})
