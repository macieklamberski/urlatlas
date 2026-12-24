import { libsyn as feeds } from '../tables/feeds/libsyn.js'
import { hosts, libsyn as pages } from '../tables/pages/libsyn.js'
import { definePlatform } from '../utils/platforms.js'

export const libsyn = definePlatform({
  hosts,
  feeds,
  pages,
})
