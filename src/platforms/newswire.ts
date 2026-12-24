import { newswire as feeds } from '../tables/feeds/newswire.js'
import { hosts, newswire as pages } from '../tables/pages/newswire.js'
import { definePlatform } from '../utils/platforms.js'

export const newswire = definePlatform({
  hosts,
  feeds,
  pages,
})
