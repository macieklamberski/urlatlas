import { grav as feeds } from '../feeds/grav.js'
import { grav as pages } from '../pages/grav.js'
import { definePlatform } from '../utils/platforms.js'

export const grav = definePlatform({
  feeds,
  pages,
})
