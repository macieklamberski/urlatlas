import { goope as feeds } from '../tables/feeds/goope.js'
import { hosts, goope as pages } from '../tables/pages/goope.js'
import { definePlatform } from '../utils/platforms.js'

export const goope = definePlatform({
  hosts,
  feeds,
  pages,
})
