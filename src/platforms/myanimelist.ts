import { myanimelist as feeds } from '../feeds/myanimelist.js'
import { hosts, myanimelist as pages } from '../pages/myanimelist.js'
import { definePlatform } from '../utils/platforms.js'

export const myanimelist = definePlatform({
  hosts,
  feeds,
  pages,
})
