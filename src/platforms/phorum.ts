import { phorum as feeds } from '../tables/feeds/phorum.js'
import { phorum as pages } from '../tables/pages/phorum.js'
import { definePlatform } from '../utils/platforms.js'

export const phorum = definePlatform({
  feeds,
  pages,
})
