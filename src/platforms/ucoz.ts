import { ucoz as feeds } from '../feeds/ucoz.js'
import { hosts, ucoz as pages } from '../pages/ucoz.js'
import { definePlatform } from '../utils/platforms.js'

export const ucoz = definePlatform({
  hosts,
  feeds,
  pages,
})
