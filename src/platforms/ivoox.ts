import { ivoox as feeds } from '../feeds/ivoox.js'
import { hosts, ivoox as pages } from '../pages/ivoox.js'
import { definePlatform } from '../utils/platforms.js'

export const ivoox = definePlatform({
  hosts,
  feeds,
  pages,
})
