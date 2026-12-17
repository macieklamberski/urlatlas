import { hashnode as feeds } from '../feeds/hashnode.js'
import { hosts, hashnode as pages } from '../pages/hashnode.js'
import { definePlatform } from '../utils/platforms.js'

export const hashnode = definePlatform({
  hosts,
  feeds,
  pages,
})
