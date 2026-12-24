import { librivox as feeds } from '../tables/feeds/librivox.js'
import { hosts, librivox as pages } from '../tables/pages/librivox.js'
import { definePlatform } from '../utils/platforms.js'

export const librivox = definePlatform({
  hosts,
  feeds,
  pages,
})
