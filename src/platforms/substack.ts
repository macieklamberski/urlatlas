import { substack as feeds } from '../tables/feeds/substack.js'
import { hosts, substack as pages } from '../tables/pages/substack.js'
import { definePlatform } from '../utils/platforms.js'

export const substack = definePlatform({
  hosts,
  feeds,
  pages,
})
