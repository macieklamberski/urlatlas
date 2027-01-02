import { maily as feeds } from '../tables/feeds/maily.js'
import { hosts, maily as pages } from '../tables/pages/maily.js'
import { definePlatform } from '../utils/platforms.js'

export const maily = definePlatform({
  hosts,
  feeds,
  pages,
})
