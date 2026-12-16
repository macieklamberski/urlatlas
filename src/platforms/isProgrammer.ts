import { isProgrammer as feeds } from '../feeds/isProgrammer.js'
import { hosts, isProgrammer as pages } from '../pages/isProgrammer.js'
import { definePlatform } from '../utils/platforms.js'

export const isProgrammer = definePlatform({
  hosts,
  feeds,
  pages,
})
