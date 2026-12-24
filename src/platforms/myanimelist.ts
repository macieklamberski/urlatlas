import { myanimelist as feeds } from '../tables/feeds/myanimelist.js'
import { hosts, myanimelist as pages } from '../tables/pages/myanimelist.js'
import { definePlatform } from '../utils/platforms.js'

export const myanimelist = definePlatform({
  hosts,
  feeds,
  pages,
})
