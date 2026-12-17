import { cocolog as feeds } from '../feeds/cocolog.js'
import { hosts, cocolog as pages } from '../pages/cocolog.js'
import { definePlatform } from '../utils/platforms.js'

export const cocolog = definePlatform({
  hosts,
  feeds,
  pages,
})
