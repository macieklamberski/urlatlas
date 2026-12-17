import { bubblelife as feeds } from '../feeds/bubblelife.js'
import { hosts, bubblelife as pages } from '../pages/bubblelife.js'
import { definePlatform } from '../utils/platforms.js'

export const bubblelife = definePlatform({
  hosts,
  feeds,
  pages,
})
