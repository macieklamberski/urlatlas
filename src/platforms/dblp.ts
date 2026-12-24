import { dblp as feeds } from '../tables/feeds/dblp.js'
import { hosts, dblp as pages } from '../tables/pages/dblp.js'
import { definePlatform } from '../utils/platforms.js'

export const dblp = definePlatform({
  hosts,
  feeds,
  pages,
})
