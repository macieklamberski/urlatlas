import { dblp as feeds } from '../feeds/dblp.js'
import { hosts, dblp as pages } from '../pages/dblp.js'
import { definePlatform } from '../utils/platforms.js'

export const dblp = definePlatform({
  hosts,
  feeds,
  pages,
})
