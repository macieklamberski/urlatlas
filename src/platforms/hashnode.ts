import { hashnode as feeds } from '../tables/feeds/hashnode.js'
import { hosts, hashnode as pages } from '../tables/pages/hashnode.js'
import { definePlatform } from '../utils/platforms.js'

export const hashnode = definePlatform({
  hosts,
  feeds,
  pages,
})
