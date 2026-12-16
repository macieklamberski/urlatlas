import { weebly as feeds } from '../feeds/weebly.js'
import { hosts, weebly as pages } from '../pages/weebly.js'
import { definePlatform } from '../utils/platforms.js'

export const weebly = definePlatform({
  hosts,
  feeds,
  pages,
})
