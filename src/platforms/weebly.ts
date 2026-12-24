import { weebly as feeds } from '../tables/feeds/weebly.js'
import { hosts, weebly as pages } from '../tables/pages/weebly.js'
import { definePlatform } from '../utils/platforms.js'

export const weebly = definePlatform({
  hosts,
  feeds,
  pages,
})
