import { spreaker as feeds } from '../feeds/spreaker.js'
import { hosts, spreaker as pages } from '../pages/spreaker.js'
import { definePlatform } from '../utils/platforms.js'

export const spreaker = definePlatform({
  hosts,
  feeds,
  pages,
})
