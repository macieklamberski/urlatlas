import { heyWorld as feeds } from '../feeds/heyWorld.js'
import { hosts, heyWorld as pages } from '../pages/heyWorld.js'
import { definePlatform } from '../utils/platforms.js'

export const heyWorld = definePlatform({
  hosts,
  feeds,
  pages,
})
