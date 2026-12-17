import { reformal as feeds } from '../feeds/reformal.js'
import { hosts, reformal as pages } from '../pages/reformal.js'
import { definePlatform } from '../utils/platforms.js'

export const reformal = definePlatform({
  hosts,
  feeds,
  pages,
})
