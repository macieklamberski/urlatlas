import { heyWorld as feeds } from '../tables/feeds/heyWorld.js'
import { hosts, heyWorld as pages } from '../tables/pages/heyWorld.js'
import { definePlatform } from '../utils/platforms.js'

export const heyWorld = definePlatform({
  hosts,
  feeds,
  pages,
})
