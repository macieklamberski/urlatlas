import { firstory as feeds } from '../feeds/firstory.js'
import { hosts, firstory as pages } from '../pages/firstory.js'
import { definePlatform } from '../utils/platforms.js'

export const firstory = definePlatform({
  hosts,
  feeds,
  pages,
})
