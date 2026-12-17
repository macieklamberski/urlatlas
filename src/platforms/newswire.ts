import { newswire as feeds } from '../feeds/newswire.js'
import { hosts, newswire as pages } from '../pages/newswire.js'
import { definePlatform } from '../utils/platforms.js'

export const newswire = definePlatform({
  hosts,
  feeds,
  pages,
})
