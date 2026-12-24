import { castos as feeds } from '../tables/feeds/castos.js'
import { hosts, castos as pages } from '../tables/pages/castos.js'
import { definePlatform } from '../utils/platforms.js'

export const castos = definePlatform({
  hosts,
  feeds,
  pages,
})
