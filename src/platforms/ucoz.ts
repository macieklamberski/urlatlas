import { ucoz as feeds } from '../tables/feeds/ucoz.js'
import { hosts, ucoz as pages } from '../tables/pages/ucoz.js'
import { definePlatform } from '../utils/platforms.js'

export const ucoz = definePlatform({
  hosts,
  feeds,
  pages,
})
