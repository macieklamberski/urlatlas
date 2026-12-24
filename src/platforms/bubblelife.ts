import { bubblelife as feeds } from '../tables/feeds/bubblelife.js'
import { hosts, bubblelife as pages } from '../tables/pages/bubblelife.js'
import { definePlatform } from '../utils/platforms.js'

export const bubblelife = definePlatform({
  hosts,
  feeds,
  pages,
})
