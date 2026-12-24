import { neocities as feeds } from '../tables/feeds/neocities.js'
import { hosts, neocities as pages } from '../tables/pages/neocities.js'
import { definePlatform } from '../utils/platforms.js'

export const neocities = definePlatform({
  hosts,
  feeds,
  pages,
})
