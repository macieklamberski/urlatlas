import { librivox as feeds } from '../feeds/librivox.js'
import { hosts, librivox as pages } from '../pages/librivox.js'
import { definePlatform } from '../utils/platforms.js'

export const librivox = definePlatform({
  hosts,
  feeds,
  pages,
})
